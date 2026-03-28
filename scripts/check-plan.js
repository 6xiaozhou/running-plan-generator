const fs = require('fs');
const path = require('path');

const allowedTypes = new Set(['E', 'M', 'T', 'I', 'R', 'Rest', 'XT']);
const allowedPlanModes = new Set(['provisional-framework', 'detailed-plan']);
const allowedPaceAnchors = new Set(['current', 'goal', 'effort', 'mixed']);

function readPlan(filePath) {
    const absolute = path.resolve(filePath);
    const raw = fs.readFileSync(absolute, 'utf8').replace(/^\uFEFF/, '');
    return JSON.parse(raw);
}

function isNumber(value) {
    return typeof value === 'number' && !Number.isNaN(value);
}

function createReporter() {
    return {
        errors: [],
        warnings: [],
        fail(message) {
            this.errors.push(message);
        },
        warn(message) {
            this.warnings.push(message);
        },
    };
}

function getWeekTotal(week) {
    if (isNumber(week.target_total_km)) {
        return week.target_total_km;
    }
    return week.total_km;
}

function sessionCountsTowardTotal(session) {
    if (typeof session.counts_toward_total === 'boolean') {
        return session.counts_toward_total;
    }
    return session.is_optional === true ? false : true;
}

function getQualityKm(session, weekNumber, reporter) {
    if (isNumber(session.quality_km)) {
        return session.quality_km;
    }

    if (session.quality === true && ['T', 'I', 'R', 'M'].includes(session.type)) {
        reporter.warn(`Week ${weekNumber}: session "${session.name}" is marked quality but does not declare quality_km.`);
    }

    return 0;
}

function validatePatternSelection(plan, required, reporter) {
    if (!plan.pattern_selection) {
        if (required) {
            reporter.warn('Detailed Daniels plan should include pattern_selection.');
        }
        return;
    }

    if (typeof plan.pattern_selection !== 'object') {
        reporter.fail('pattern_selection must be an object.');
        return;
    }

    if (typeof plan.pattern_selection.family !== 'string' || !plan.pattern_selection.family) {
        reporter.warn('pattern_selection should include family.');
    }

    if (!Array.isArray(plan.pattern_selection.pattern_ids) || plan.pattern_selection.pattern_ids.length === 0) {
        reporter.warn('pattern_selection should include at least one pattern id.');
    }

    if (typeof plan.pattern_selection.variation_rule_ids !== 'undefined' && !Array.isArray(plan.pattern_selection.variation_rule_ids)) {
        reporter.fail('pattern_selection.variation_rule_ids must be an array when present.');
    }

    if (typeof plan.pattern_selection.source_files !== 'undefined' && !Array.isArray(plan.pattern_selection.source_files)) {
        reporter.fail('pattern_selection.source_files must be an array when present.');
    }
}

function validateRoot(plan, reporter) {
    if (plan.plan_mode && !allowedPlanModes.has(plan.plan_mode)) {
        reporter.fail(`Unsupported plan_mode "${plan.plan_mode}".`);
    }

    const planMode = plan.plan_mode || 'detailed-plan';

    if (!plan.plan_mode) {
        reporter.warn('Plan should declare plan_mode explicitly.');
    }

    if (!plan.goal || typeof plan.goal !== 'object') {
        reporter.fail('Plan must include goal.');
        return;
    }

    if (planMode === 'provisional-framework') {
        validatePatternSelection(plan, false, reporter);

        if (!Array.isArray(plan.missing_inputs)) {
            reporter.warn('Provisional framework should include missing_inputs.');
        }

        if (!plan.framework || typeof plan.framework !== 'object') {
            reporter.fail('Provisional framework must include framework.');
            return;
        }

        if (!Array.isArray(plan.framework.phases)) {
            reporter.warn('Provisional framework should include framework.phases.');
        }

        if (!Array.isArray(plan.framework.weekly_structure)) {
            reporter.warn('Provisional framework should include framework.weekly_structure.');
        }

        return;
    }

    if (!Array.isArray(plan.weeks)) {
        reporter.fail('Detailed plan must include weeks.');
        return;
    }

    validatePatternSelection(plan, true, reporter);

    if (!plan.athlete || typeof plan.athlete !== 'object') {
        reporter.warn('Detailed plan is missing athlete metadata.');
        return;
    }

    if (!isNumber(plan.athlete.current_weekly_km)) {
        reporter.warn('Detailed plan athlete metadata should include current_weekly_km.');
    }

    if (!isNumber(plan.athlete.available_days_per_week)) {
        reporter.warn('Detailed plan athlete metadata should include available_days_per_week.');
    }

    if (typeof plan.athlete.injury_status !== 'string') {
        reporter.warn('Detailed plan athlete metadata should include injury_status.');
    }
}

function validatePaceStrategy(plan, weekNumber, session, reporter) {
    if (!session.pace_anchor) {
        return;
    }

    if (!allowedPaceAnchors.has(session.pace_anchor)) {
        reporter.fail(`Week ${weekNumber}: session "${session.name}" has unsupported pace_anchor "${session.pace_anchor}".`);
        return;
    }

    if (session.pace_anchor === 'goal') {
        if (!plan.pace_strategy || !isNumber(plan.pace_strategy.goal_pace_unlock_week)) {
            reporter.warn(`Week ${weekNumber}: session "${session.name}" uses goal pace without goal_pace_unlock_week.`);
            return;
        }

        if (weekNumber < plan.pace_strategy.goal_pace_unlock_week) {
            reporter.warn(`Week ${weekNumber}: session "${session.name}" uses goal pace before unlock week ${plan.pace_strategy.goal_pace_unlock_week}.`);
        }
    }
}

function validateSession(session, week, plan, reporter) {
    if (!allowedTypes.has(session.type)) {
        reporter.fail(`Week ${week.week}: unsupported session type "${session.type}".`);
    }

    if (!isNumber(session.distance_km) || session.distance_km < 0) {
        reporter.fail(`Week ${week.week}: session "${session.name}" has invalid distance_km.`);
    }

    if (typeof session.is_optional !== 'undefined' && typeof session.is_optional !== 'boolean') {
        reporter.fail(`Week ${week.week}: session "${session.name}" has invalid is_optional flag.`);
    }

    if (typeof session.counts_toward_total !== 'undefined' && typeof session.counts_toward_total !== 'boolean') {
        reporter.fail(`Week ${week.week}: session "${session.name}" has invalid counts_toward_total flag.`);
    }

    if (typeof session.is_optional === 'boolean' && typeof session.counts_toward_total !== 'boolean') {
        reporter.warn(`Week ${week.week}: session "${session.name}" should set counts_toward_total explicitly when is_optional is present.`);
    }

    if (session.type === 'Rest' && session.distance_km !== 0) {
        reporter.warn(`Week ${week.week}: rest session "${session.name}" should usually have distance_km 0.`);
    }

    ['quality_km', 'warmup_km', 'cooldown_km', 'recovery_km'].forEach((key) => {
        if (typeof session[key] !== 'undefined' && (!isNumber(session[key]) || session[key] < 0)) {
            reporter.fail(`Week ${week.week}: session "${session.name}" has invalid ${key}.`);
        }
    });

    const componentKeys = ['quality_km', 'warmup_km', 'cooldown_km', 'recovery_km'];
    const hasAllComponents = componentKeys.every((key) => isNumber(session[key]));
    if (hasAllComponents) {
        const componentTotal = session.quality_km + session.warmup_km + session.cooldown_km + session.recovery_km;
        if (componentTotal - session.distance_km > 0.25) {
            reporter.warn(`Week ${week.week}: session "${session.name}" components sum to ${componentTotal} km but distance_km is ${session.distance_km}.`);
        }
    }

    validatePaceStrategy(plan, week.week, session, reporter);
}

function validateFrameworkStructure(plan, reporter) {
    if (!plan.framework || typeof plan.framework !== 'object') {
        return;
    }

    if (typeof plan.framework.cycle_length_weeks !== 'undefined' && (!isNumber(plan.framework.cycle_length_weeks) || plan.framework.cycle_length_weeks <= 0)) {
        reporter.fail('Provisional framework has invalid cycle_length_weeks.');
    }

    if (Array.isArray(plan.framework.weekly_structure)) {
        plan.framework.weekly_structure.forEach((entry, index) => {
            if (typeof entry.day !== 'string' || !entry.day) {
                reporter.warn(`Framework weekly_structure entry ${index + 1} should include day.`);
            }

            if (typeof entry.role !== 'string' || !entry.role) {
                reporter.warn(`Framework weekly_structure entry ${index + 1} should include role.`);
            }

            if (typeof entry.session_type !== 'undefined' && !allowedTypes.has(entry.session_type)) {
                reporter.fail(`Framework weekly_structure entry ${index + 1} has unsupported session_type "${entry.session_type}".`);
            }

            if (typeof entry.is_optional !== 'undefined' && typeof entry.is_optional !== 'boolean') {
                reporter.fail(`Framework weekly_structure entry ${index + 1} has invalid is_optional flag.`);
            }
        });
    }
}

function validateWeeks(plan, reporter) {
    const weeks = plan.weeks;
    let previousTotal = null;

    weeks.forEach((week) => {
        const weekTotal = getWeekTotal(week);

        if (!isNumber(weekTotal) || weekTotal < 0) {
            reporter.fail(`Week ${week.week}: invalid target_total_km.`);
            return;
        }

        if (!Array.isArray(week.sessions)) {
            reporter.fail(`Week ${week.week}: sessions must be an array.`);
            return;
        }

        let countedTotal = 0;
        let allSessionsTotal = 0;
        let qualityCount = 0;
        let longestRun = 0;
        let intervalQualityKm = 0;
        let repetitionQualityKm = 0;
        let mandatoryRunDays = 0;

        week.sessions.forEach((session) => {
            validateSession(session, week, plan, reporter);
            allSessionsTotal += session.distance_km;
            if (sessionCountsTowardTotal(session)) {
                countedTotal += session.distance_km;
            }
            if (session.quality) {
                qualityCount += 1;
            }
            if (sessionCountsTowardTotal(session) && session.distance_km > longestRun) {
                longestRun = session.distance_km;
            }
            if (session.type === 'I') {
                intervalQualityKm += getQualityKm(session, week.week, reporter);
            }
            if (session.type === 'R') {
                repetitionQualityKm += getQualityKm(session, week.week, reporter);
            }
            if (session.type !== 'Rest' && session.type !== 'XT' && session.is_optional !== true) {
                mandatoryRunDays += 1;
            }
        });

        const diff = Math.abs(countedTotal - weekTotal);
        if (diff > 0.5) {
            reporter.warn(`Week ${week.week}: counted session distances sum to ${countedTotal} km but target_total_km is ${weekTotal}.`);
        }

        if (qualityCount > 2) {
            reporter.warn(`Week ${week.week}: ${qualityCount} quality sessions detected. Review recovery risk.`);
        }

        if (plan.athlete && isNumber(plan.athlete.available_days_per_week) && mandatoryRunDays > plan.athlete.available_days_per_week) {
            reporter.warn(`Week ${week.week}: ${mandatoryRunDays} mandatory run days exceed available_days_per_week ${plan.athlete.available_days_per_week}.`);
        }

        if (weekTotal > 0 && longestRun / weekTotal > 0.35) {
            reporter.warn(`Week ${week.week}: longest run is more than 35% of weekly volume.`);
        }

        if (weekTotal > 0 && intervalQualityKm / weekTotal > 0.08) {
            reporter.warn(`Week ${week.week}: interval quality volume exceeds 8% of weekly volume.`);
        }

        if (weekTotal > 0 && repetitionQualityKm / weekTotal > 0.05) {
            reporter.warn(`Week ${week.week}: repetition quality volume exceeds 5% of weekly volume.`);
        }

        if (previousTotal !== null && previousTotal > 0) {
            const increase = (weekTotal - previousTotal) / previousTotal;
            if (increase > 0.15) {
                reporter.warn(`Week ${week.week}: weekly volume jump is ${(increase * 100).toFixed(1)}%.`);
            }
        }

        if (countedTotal < allSessionsTotal) {
            reporter.warn(`Week ${week.week}: optional or non-counted sessions add ${(allSessionsTotal - countedTotal).toFixed(1)} km beyond the weekly total.`);
        }

        previousTotal = weekTotal;
    });
}

function validatePlan(plan) {
    const reporter = createReporter();
    const planMode = plan.plan_mode || 'detailed-plan';

    validateRoot(plan, reporter);

    if (reporter.errors.length > 0) {
        return {
            ok: false,
            errors: reporter.errors,
            warnings: reporter.warnings,
        };
    }

    if (planMode === 'provisional-framework') {
        validateFrameworkStructure(plan, reporter);
    } else {
        validateWeeks(plan, reporter);
    }

    return {
        ok: reporter.errors.length === 0,
        errors: reporter.errors,
        warnings: reporter.warnings,
    };
}

function validatePlanFile(filePath) {
    const plan = readPlan(filePath);
    return validatePlan(plan);
}

function main() {
    const filePath = process.argv[2];

    if (!filePath) {
        console.error('Usage: node scripts/check-plan.js <plan.json>');
        process.exit(1);
    }

    let result;
    try {
        result = validatePlanFile(filePath);
    } catch (error) {
        console.error(`ERROR: failed to read or parse plan JSON: ${error.message}`);
        process.exit(1);
    }

    result.warnings.forEach((message) => {
        console.warn(`WARN: ${message}`);
    });

    result.errors.forEach((message) => {
        console.error(`ERROR: ${message}`);
    });

    if (!result.ok) {
        process.exit(1);
    }

    console.log('Plan check completed.');
}

if (require.main === module) {
    main();
}

module.exports = {
    readPlan,
    validatePlan,
    validatePlanFile,
    allowedTypes,
    allowedPlanModes,
    allowedPaceAnchors,
};
