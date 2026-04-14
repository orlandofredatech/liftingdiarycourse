import 'dotenv/config';
import { db } from './index';
import { exercises, workouts, workoutExercises, sets } from './schema';

async function seed() {
  console.log('Seeding exercises...');
  await db.insert(exercises).values([
    { id: 'a1000000-0000-0000-0000-000000000001', name: 'Bench Press' },
    { id: 'a1000000-0000-0000-0000-000000000002', name: 'Squat' },
    { id: 'a1000000-0000-0000-0000-000000000003', name: 'Deadlift' },
    { id: 'a1000000-0000-0000-0000-000000000004', name: 'Overhead Press' },
    { id: 'a1000000-0000-0000-0000-000000000005', name: 'Barbell Row' },
    { id: 'a1000000-0000-0000-0000-000000000006', name: 'Pull-Up' },
  ]);

  console.log('Seeding workouts...');
  await db.insert(workouts).values([
    {
      id: 'b1000000-0000-0000-0000-000000000001',
      userId: 'embe.si.mon.1.56@gmail.com',
      name: 'Push Day A',
      startedAt: new Date('2026-04-07T09:00:00'),
      completedAt: new Date('2026-04-07T10:15:00'),
    },
    {
      id: 'b1000000-0000-0000-0000-000000000002',
      userId: 'embe.si.mon.1.56@gmail.com',
      name: 'Pull Day A',
      startedAt: new Date('2026-04-09T09:00:00'),
      completedAt: new Date('2026-04-09T10:30:00'),
    },
    {
      id: 'b1000000-0000-0000-0000-000000000003',
      userId: 'embe.si.mon.1.56@gmail.com',
      name: 'Leg Day A',
      startedAt: new Date('2026-04-11T09:00:00'),
      completedAt: new Date('2026-04-11T10:45:00'),
    },
  ]);

  console.log('Seeding workout exercises...');
  await db.insert(workoutExercises).values([
    { id: 'c1000000-0000-0000-0000-000000000001', workoutId: 'b1000000-0000-0000-0000-000000000001', exerciseId: 'a1000000-0000-0000-0000-000000000001', order: 1 },
    { id: 'c1000000-0000-0000-0000-000000000002', workoutId: 'b1000000-0000-0000-0000-000000000001', exerciseId: 'a1000000-0000-0000-0000-000000000004', order: 2 },
    { id: 'c1000000-0000-0000-0000-000000000003', workoutId: 'b1000000-0000-0000-0000-000000000001', exerciseId: 'a1000000-0000-0000-0000-000000000002', order: 3 },
    { id: 'c1000000-0000-0000-0000-000000000004', workoutId: 'b1000000-0000-0000-0000-000000000002', exerciseId: 'a1000000-0000-0000-0000-000000000003', order: 1 },
    { id: 'c1000000-0000-0000-0000-000000000005', workoutId: 'b1000000-0000-0000-0000-000000000002', exerciseId: 'a1000000-0000-0000-0000-000000000005', order: 2 },
    { id: 'c1000000-0000-0000-0000-000000000006', workoutId: 'b1000000-0000-0000-0000-000000000002', exerciseId: 'a1000000-0000-0000-0000-000000000006', order: 3 },
    { id: 'c1000000-0000-0000-0000-000000000007', workoutId: 'b1000000-0000-0000-0000-000000000003', exerciseId: 'a1000000-0000-0000-0000-000000000002', order: 1 },
    { id: 'c1000000-0000-0000-0000-000000000008', workoutId: 'b1000000-0000-0000-0000-000000000003', exerciseId: 'a1000000-0000-0000-0000-000000000003', order: 2 },
    { id: 'c1000000-0000-0000-0000-000000000009', workoutId: 'b1000000-0000-0000-0000-000000000003', exerciseId: 'a1000000-0000-0000-0000-000000000005', order: 3 },
  ]);

  console.log('Seeding sets...');
  await db.insert(sets).values([
    // Bench Press - Push Day A
    { workoutExerciseId: 'c1000000-0000-0000-0000-000000000001', setNumber: 1, reps: 8, weightLb: '185', rpe: '7' },
    { workoutExerciseId: 'c1000000-0000-0000-0000-000000000001', setNumber: 2, reps: 7, weightLb: '185', rpe: '8' },
    { workoutExerciseId: 'c1000000-0000-0000-0000-000000000001', setNumber: 3, reps: 6, weightLb: '185', rpe: '9' },
    // Overhead Press - Push Day A
    { workoutExerciseId: 'c1000000-0000-0000-0000-000000000002', setNumber: 1, reps: 8, weightLb: '115', rpe: '7' },
    { workoutExerciseId: 'c1000000-0000-0000-0000-000000000002', setNumber: 2, reps: 7, weightLb: '115', rpe: '8' },
    { workoutExerciseId: 'c1000000-0000-0000-0000-000000000002', setNumber: 3, reps: 6, weightLb: '115', rpe: '9' },
    // Squat - Push Day A
    { workoutExerciseId: 'c1000000-0000-0000-0000-000000000003', setNumber: 1, reps: 5, weightLb: '225', rpe: '7' },
    { workoutExerciseId: 'c1000000-0000-0000-0000-000000000003', setNumber: 2, reps: 5, weightLb: '225', rpe: '8' },
    { workoutExerciseId: 'c1000000-0000-0000-0000-000000000003', setNumber: 3, reps: 4, weightLb: '225', rpe: '9' },
    // Deadlift - Pull Day A
    { workoutExerciseId: 'c1000000-0000-0000-0000-000000000004', setNumber: 1, reps: 5, weightLb: '315', rpe: '7' },
    { workoutExerciseId: 'c1000000-0000-0000-0000-000000000004', setNumber: 2, reps: 4, weightLb: '315', rpe: '8' },
    { workoutExerciseId: 'c1000000-0000-0000-0000-000000000004', setNumber: 3, reps: 3, weightLb: '315', rpe: '9' },
    // Barbell Row - Pull Day A
    { workoutExerciseId: 'c1000000-0000-0000-0000-000000000005', setNumber: 1, reps: 8, weightLb: '155', rpe: '7' },
    { workoutExerciseId: 'c1000000-0000-0000-0000-000000000005', setNumber: 2, reps: 8, weightLb: '155', rpe: '8' },
    { workoutExerciseId: 'c1000000-0000-0000-0000-000000000005', setNumber: 3, reps: 7, weightLb: '155', rpe: '9' },
    // Pull-Up - Pull Day A
    { workoutExerciseId: 'c1000000-0000-0000-0000-000000000006', setNumber: 1, reps: 8, weightLb: '0', rpe: '7' },
    { workoutExerciseId: 'c1000000-0000-0000-0000-000000000006', setNumber: 2, reps: 7, weightLb: '0', rpe: '8' },
    { workoutExerciseId: 'c1000000-0000-0000-0000-000000000006', setNumber: 3, reps: 6, weightLb: '0', rpe: '9' },
    // Squat - Leg Day A
    { workoutExerciseId: 'c1000000-0000-0000-0000-000000000007', setNumber: 1, reps: 5, weightLb: '245', rpe: '7' },
    { workoutExerciseId: 'c1000000-0000-0000-0000-000000000007', setNumber: 2, reps: 5, weightLb: '245', rpe: '8' },
    { workoutExerciseId: 'c1000000-0000-0000-0000-000000000007', setNumber: 3, reps: 4, weightLb: '245', rpe: '9' },
    // Deadlift - Leg Day A
    { workoutExerciseId: 'c1000000-0000-0000-0000-000000000008', setNumber: 1, reps: 3, weightLb: '335', rpe: '8' },
    { workoutExerciseId: 'c1000000-0000-0000-0000-000000000008', setNumber: 2, reps: 3, weightLb: '335', rpe: '8.5' },
    { workoutExerciseId: 'c1000000-0000-0000-0000-000000000008', setNumber: 3, reps: 2, weightLb: '335', rpe: '9.5' },
    // Barbell Row - Leg Day A
    { workoutExerciseId: 'c1000000-0000-0000-0000-000000000009', setNumber: 1, reps: 8, weightLb: '165', rpe: '7' },
    { workoutExerciseId: 'c1000000-0000-0000-0000-000000000009', setNumber: 2, reps: 8, weightLb: '165', rpe: '8' },
    { workoutExerciseId: 'c1000000-0000-0000-0000-000000000009', setNumber: 3, reps: 6, weightLb: '165', rpe: '9' },
  ]);

  console.log('Seed complete!');
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
