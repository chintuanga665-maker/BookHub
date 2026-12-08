/**
 * Rule-Based Weighted Matching Algorithm for Abroad Support Platform
 * Evaluates compatibility between a requester (e.g., student aspirant)
 * and an existing abroad member or peer.
 */

function calculateMatchScore(targetProfile, candidateProfile) {
  let score = 0;
  const reasons = [];

  const tDest = targetProfile.destination || {};
  const cDest = candidateProfile.destination || {};

  const tInd = targetProfile.indianBackground || {};
  const cInd = candidateProfile.indianBackground || {};

  const tEdu = targetProfile.education || {};
  const cEdu = candidateProfile.education || {};

  const tCar = targetProfile.career || {};
  const cCar = candidateProfile.career || {};

  // 1. Destination City Match (+25)
  if (
    tDest.city &&
    cDest.city &&
    tDest.city.toLowerCase().trim() === cDest.city.toLowerCase().trim()
  ) {
    score += 25;
    reasons.push(`Destination City: ${cDest.city}`);
  } else if (
    // 2. Destination Country Match (+15)
    tDest.country &&
    cDest.country &&
    tDest.country.toLowerCase().trim() === cDest.country.toLowerCase().trim()
  ) {
    score += 15;
    reasons.push(`Destination Country: ${cDest.country}`);
  }

  // 3. Indian City / District Match (+15)
  if (
    tInd.city &&
    cInd.city &&
    tInd.city.toLowerCase().trim() === cInd.city.toLowerCase().trim()
  ) {
    score += 15;
    reasons.push(`Hometown: ${cInd.city}`);
  } else if (
    tInd.district &&
    cInd.district &&
    tInd.district.toLowerCase().trim() === cInd.district.toLowerCase().trim()
  ) {
    score += 12;
    reasons.push(`District: ${cInd.district}`);
  }

  // 4. Indian State Match (+10)
  if (
    tInd.state &&
    cInd.state &&
    tInd.state.toLowerCase().trim() === cInd.state.toLowerCase().trim()
  ) {
    score += 10;
    reasons.push(`Origin State: ${cInd.state}`);
  }

  // 5. Shared Languages (+10)
  const tLangs = (tInd.languages || []).map((l) => l.toLowerCase().trim());
  const cLangs = (cInd.languages || []).map((l) => l.toLowerCase().trim());
  const sharedLangs = tLangs.filter((l) => cLangs.includes(l));

  if (sharedLangs.length > 0) {
    score += 10;
    const formattedLangs = sharedLangs
      .map((l) => l.charAt(0).toUpperCase() + l.slice(1))
      .join(', ');
    reasons.push(`Speaks: ${formattedLangs}`);
  }

  // 6. University Match (+10)
  if (
    tEdu.university &&
    cEdu.university &&
    tEdu.university.toLowerCase().trim() === cEdu.university.toLowerCase().trim()
  ) {
    score += 10;
    reasons.push(`University: ${cEdu.university}`);
  }

  // 7. Course / Major Match (+5)
  if (
    tEdu.course &&
    cEdu.course &&
    (tEdu.course.toLowerCase().includes(cEdu.course.toLowerCase()) ||
      cEdu.course.toLowerCase().includes(tEdu.course.toLowerCase()))
  ) {
    score += 5;
    reasons.push(`Field: ${cEdu.course}`);
  }

  // 8. Career / Profession Match (+5)
  if (
    tCar.careerGoal &&
    cCar.profession &&
    (tCar.careerGoal.toLowerCase().includes(cCar.profession.toLowerCase()) ||
      cCar.profession.toLowerCase().includes(tCar.careerGoal.toLowerCase()))
  ) {
    score += 5;
    reasons.push(`Career Path: ${cCar.profession}`);
  }

  // 9. Willing Helper Bonus (+5)
  if (candidateProfile.isWillingToHelpNewcomers) {
    score += 5;
    reasons.push('Actively helps newcomers');
  }

  // Cap score at 100
  score = Math.min(100, score);

  return {
    score,
    reasons,
  };
}

module.exports = {
  calculateMatchScore,
};
