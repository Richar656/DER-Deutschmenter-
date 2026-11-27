# Security Specification — DER Deutschmentor

## 1. Data Invariants
1. **Owner & Admin Profile Access**: `users/{userId}` can only be read (`get`) by the verified owner (`isOwner(userId)`) or a verified admin (`isAdmin()`). `list` on `/users` is restricted exclusively to `isAdmin()`.
2. **Strict PII Isolation**: Email, phone, and auth provider details live in `users/{userId}/private/info` (`docId == 'info'`) and are readable only by `isOwner(userId)` or `isAdmin()`.
3. **Subcollection Master Gate**: `private`, `dailyLessons`, `learnedTopics`, and `moduleProgress` require the parent `users/{userId}` document to exist (or be created atomically in the same batch).
4. **Immutable Identity & Anti-Escalation**:
   - `uid`, `userId`, and `createdAt` cannot be modified after creation.
   - Students creating `users/{userId}` are forced to `role == 'student'`, `plan == 'free'`, `unlockedLevels.size() == 0`, and `adminNote == ''`.
   - Students cannot modify `role`, `plan`, `unlockedLevels`, or `adminNote` on `users/{userId}`. Only `isAdmin()` can manage those fields.
5. **Strict Key & Boundary Validation**: Shadow fields are rejected via `hasOnly` on create and `affectedKeys().hasOnly(...)` on update. All strings, integers, and lists enforce `.size()` and min/max bounds.
6. **Verified Email Gate**: All user-owned writes require `request.auth != null && request.auth.token.email_verified == true`.
7. **Admin-Only Settings & Drafts**: `courseSettings/global` and `adminDrafts/*` can only be created, updated, or deleted by `isAdmin()`.
8. **Exam Integrity & Relational Certificate Gate (`examSubmissions` & `certificates`)**:
   - Students can create `examSubmissions` ONLY for themselves (`userId == request.auth.uid`), with `status in ['ai_graded', 'pending_review']`, `adminComment == ''`, `reviewedByUid == ''`, and bounded `speakingAudioDataUrl` (`<= 450000` chars).
   - Students cannot modify `examSubmissions` after submission (only `isAdmin()` can manually override scores, update `passed`, or add `adminComment`).
   - Creating a `certificates/{certId}` document by a student requires `exists()` and `get()` verification that the referenced `submissionId` exists, belongs to `request.auth.uid`, has `examType == 'final'`, and has `passed == true`.
9. **Bookings & Payments Integrity (`premiumBookings/{bookingId}`)**:
   - Students create bookings only for themselves (`status == 'pending'`, `activatedByUid == ''`, `amountFcfa` bounded `1000..250000`).
   - Students may only attach `paymentMethod` / `transactionId` while `status == 'pending'`.
   - Only `isAdmin()` can mark bookings as `'paid'`, `'activated'`, or `'rejected'`.

## 2. Attack Payloads (All Must Yield PERMISSION_DENIED)
1. **Unauthenticated Profile Read**: `GET /users/userA` with `auth == null`.
2. **Cross-User Profile / PII Read**: `GET /users/userA` or `GET /users/userA/private/info` signed in as `userB` (non-admin).
3. **Unscoped Student Directory List**: `LIST /users` signed in as a non-admin student.
4. **Role Self-Escalation on Create**: `CREATE /users/userA` with `{ role: "admin", plan: "premium", unlockedLevels: ["B2"] }`.
5. **Plan Self-Escalation on Update**: `UPDATE /users/userA` by owner changing `{ plan: "premium" }` or `{ unlockedLevels: ["A1"] }`.
6. **Client Timestamp Spoofing**: `CREATE /users/userA` with `createdAt: "2020-01-01T00:00:00Z"` instead of `request.time`.
7. **ID Poisoning**: `CREATE /users/userA/moduleProgress/../../evil` or 200-char ID.
8. **Self-Grading Exam Submission**: `CREATE /examSubmissions/sub1` with `status: "admin_graded"` or `UPDATE /examSubmissions/sub1` by student changing `totalScore: 100`.
9. **Forged Certificate Creation**: `CREATE /certificates/cert1` referencing a failed or non-existent `submissionId`.
10. **Oversized Audio Payload DoS**: `CREATE /examSubmissions/sub1` with `speakingAudioDataUrl` > 450,000 chars.
11. **Non-Admin Settings Tampering**: `UPDATE /courseSettings/global` changing `modulePassMarkPct: 0` or `priceA1: 1` as a student.
12. **Self-Activating Booking / Mark-as-Paid**: `UPDATE /premiumBookings/b1` by a student setting `status: "paid"` or `"activated"`.
