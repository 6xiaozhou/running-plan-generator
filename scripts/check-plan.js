const fs = require('fs');
const path = require('path');

const allowedTypes = new Set(['E', 'M', 'T', 'I', 'R', 'Rest', 'XT']);

function fail(message) {
    console.error(`ERROR: ${message}`);
    process.exitCode = 1;
}

function warn(message) {
    console.warn(`WARN: ${message}`);
}

function readPlan(filePath) {
    const absolute = path.resolve(filePath);
    const raw = fs.readFileSync(absolute, 'utf8');
    return JSON.parse(raw);
}

function validateSession(session, week) {
    if (!allowedTypes.has(session.type)) {
        fail(`Week ${week.week}: unsupported session type "${session.type}".`);
    }

    if (typeof session.distance_km !== 'number' || Number.isNaN(session.distance_km) || session.distance_km < 0) {
        fail(`Week ${week.week}: session "${session.name}" has invalid distance_km.`);
    }
}

function validateWeeks(weeks) {
    let previousTotal = null;

    weeks.forEach((week) => {
        if (typeof week.total_km !== 'number' || week.total_km < 0) {
            fail(`Week ${week.week}: invalid total_km.`);
            return;
        }

        if (!Array.isArray(week.sessions)) {
            fail(`Week ${week.week}: sessions must be an array.`);
            return;
        }

        let computedTotal = 0;
        let qualityCount = 0;
        let longestRun = 0;
        let intervalKm = 0;
        let repetitionKm = 0;

        week.sessions.forEach((session) => {
            validateSession(session, week);
            computedTotal += session.distance_km;
            if (session.quality) {
                qualityCount += 1;
            }
            if (session.distance_km > longestRun) {
                longestRun = session.distance_km;
            }
            if (session.type === 'I') {
                intervalKm += session.distance_km;
            }
            if (session.type === 'R') {
                repetitionKm += session.distance_km;
            }
        });

        const diff = Math.abs(computedTotal - week.total_km);
        if (diff > 1.0) {
            warn(`Week ${week.week}: session distances sum to ${computedTotal} km but total_km is ${week.total_km}.`);
        }

        if (qualityCount > 2) {
            warn(`Week ${week.week}: ${qualityCount} quality sessions detected. Review recovery risk.`);
        }

        if (week.total_km > 0 && longestRun / week.total_km > 0.35) {
            warn(`Week ${week.week}: longest run is more than 35% of weekly volume.`);
        }

        if (week.total_km > 0 && intervalKm / week.total_km > 0.08) {
            warn(`Week ${week.week}: interval volume exceeds 8% of weekly volume.`);
        }

        if (week.total_km > 0 && repetitionKm / week.total_km > 0.05) {
            warn(`Week ${week.week}: repetition volume exceeds 5% of weekly volume.`);
        }

        if (previousTotal !== null && previousTotal > 0) {
            const increase = (week.total_km - previousTotal) / previousTotal;
            if (increase > 0.15) {
                warn(`Week ${week.week}: weekly volume jump is ${(increase * 100).toFixed(1)}%.`);
            }
        }

        previousTotal = week.total_km;
    });
}

function main() {
    const filePath = process.argv[2];

    if (!filePath) {
        console.error('Usage: node scripts/check-plan.js <plan.json>');
        process.exit(1);
    }

    let plan;
    try {
        plan = readPlan(filePath);
    } catch (error) {
        console.error(`ERROR: failed to read or parse plan JSON: ${error.message}`);
        process.exit(1);
    }

    if (!plan.goal || !Array.isArray(plan.weeks)) {
        fail('Plan must include goal and weeks.');
        return;
    }

    validateWeeks(plan.weeks);

    if (process.exitCode !== 1) {
        console.log('Plan check completed.');
    }
}

main();
