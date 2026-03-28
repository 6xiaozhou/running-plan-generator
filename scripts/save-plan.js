const fs = require('fs');
const path = require('path');
const { validatePlanFile } = require('./check-plan');

function usage() {
    console.error('Usage: node scripts/save-plan.js --plan-json <path> --plan-md <path> [--audit-md <path>] [--root <dir>] [--slug <slug>]');
    process.exit(1);
}

function parseArgs(argv) {
    const args = {};

    for (let i = 0; i < argv.length; i += 1) {
        const token = argv[i];
        if (!token.startsWith('--')) {
            usage();
        }

        const key = token.slice(2);
        const value = argv[i + 1];
        if (!value || value.startsWith('--')) {
            usage();
        }

        args[key] = value;
        i += 1;
    }

    return args;
}

function sanitizeSlug(slug) {
    return slug
        .toLowerCase()
        .replace(/[^a-z0-9-_]+/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '') || 'running-plan';
}

function timestampLabel(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    return `${year}${month}${day}-${hours}${minutes}${seconds}`;
}

function ensureFile(filePath, label) {
    if (!filePath) {
        throw new Error(`Missing ${label}.`);
    }
    const absolute = path.resolve(filePath);
    if (!fs.existsSync(absolute)) {
        throw new Error(`${label} does not exist: ${absolute}`);
    }
    return absolute;
}

function copyFile(source, target) {
    fs.copyFileSync(source, target);
}

function readJson(filePath) {
    return JSON.parse(fs.readFileSync(filePath, 'utf8').replace(/^\uFEFF/, ''));
}

function runValidator(planJsonPath) {
    try {
        const result = validatePlanFile(planJsonPath);
        const stdout = result.ok ? 'Plan check completed.' : '';
        const stderr = [
            ...result.warnings.map((message) => `WARN: ${message}`),
            ...result.errors.map((message) => `ERROR: ${message}`),
        ].join('\n');

        return {
            ran: true,
            exit_code: result.ok ? 0 : 1,
            stdout,
            stderr,
            ok: result.ok,
            command: 'internal-module',
        };
    } catch (error) {
        return {
            ran: true,
            exit_code: 1,
            stdout: '',
            stderr: String(error),
            ok: false,
            command: 'internal-module',
        };
    }
}

function main() {
    const args = parseArgs(process.argv.slice(2));
    const planJson = ensureFile(args['plan-json'], 'plan-json');
    const planMd = ensureFile(args['plan-md'], 'plan-md');
    const auditMd = args['audit-md'] ? ensureFile(args['audit-md'], 'audit-md') : null;
    const root = path.resolve(args.root || path.resolve(__dirname, '..', 'generated-plans'));
    const slug = sanitizeSlug(args.slug || path.basename(planMd, path.extname(planMd)));
    const bundleDir = path.join(root, `${timestampLabel()}-${slug}`);

    fs.mkdirSync(bundleDir, { recursive: true });

    const planJsonTarget = path.join(bundleDir, 'plan.json');
    const planMdTarget = path.join(bundleDir, 'plan.md');
    const auditMdTarget = auditMd ? path.join(bundleDir, 'audit.md') : null;

    copyFile(planJson, planJsonTarget);
    copyFile(planMd, planMdTarget);
    if (auditMd && auditMdTarget) {
        copyFile(auditMd, auditMdTarget);
    }

    const plan = readJson(planJsonTarget);
    const validation = runValidator(planJsonTarget);
    const validatorText = [
        `Validation ran: ${validation.ran}`,
        `Command: ${validation.command}`,
        `Exit code: ${validation.exit_code}`,
        '',
        'STDOUT:',
        validation.stdout.trimEnd(),
        '',
        'STDERR:',
        validation.stderr.trimEnd(),
    ].join('\n');

    fs.writeFileSync(path.join(bundleDir, 'validator.txt'), validatorText, 'utf8');

    const manifest = {
        created_at: new Date().toISOString(),
        slug,
        bundle_dir: bundleDir,
        plan_summary: {
            plan_mode: plan.plan_mode || null,
            goal: plan.goal || null,
            athlete: {
                available_days_per_week: plan.athlete?.available_days_per_week ?? null,
                current_weekly_km: plan.athlete?.current_weekly_km ?? null,
            },
            pattern_selection: plan.pattern_selection || null,
        },
        output_files: {
            plan_json: planJsonTarget,
            plan_md: planMdTarget,
            audit_md: auditMdTarget,
            validator_txt: path.join(bundleDir, 'validator.txt'),
        },
        source_files: {
            plan_json: planJson,
            plan_md: planMd,
            audit_md: auditMd,
        },
        validation: {
            ran: validation.ran,
            ok: validation.ok,
            exit_code: validation.exit_code,
        },
    };

    fs.writeFileSync(path.join(bundleDir, 'manifest.json'), JSON.stringify(manifest, null, 2), 'utf8');

    console.log(bundleDir);
}

main();
