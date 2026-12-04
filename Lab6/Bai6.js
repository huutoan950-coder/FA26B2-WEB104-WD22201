class StudySession {
  constructor(id, subject, targetHours) {
    this.id = id;
    this.subject = subject;
    this.targetHours = targetHours;
    this.completedHours = 0;
    this.status = "pending";
  }

  logHours(hours) {
    if (hours > 0) {
      this.completedHours += hours;
      if (this.completedHours >= this.targetHours) {
        this.status = "completed";
      } else {
        this.status = "in-progress";
      }
    }
  }

  getProgress() {
    const percent = Math.min(
      100,
      Math.round((this.completedHours / this.targetHours) * 100),
    );
    return `${percent}% (${this.completedHours}/${this.targetHours}h)`;
  }
}

class StudyPlanner {
  constructor() {
    this.sessions = [];
  }

  addSession(session) {
    this.sessions.push(session);
  }

  getCompletedSessions() {
    return this.sessions.filter((s) => s.status === "completed");
  }

  getTotalLoggedHours() {
    return this.sessions.reduce((sum, s) => sum + s.completedHours, 0);
  }
}

const planner = new StudyPlanner();
const s1 = new StudySession(1, "JavaScript BOM & DOM", 6);
const s2 = new StudySession(2, "Ôn tập Assignment", 4);

s1.logHours(6);
s2.logHours(2);

planner.addSession(s1);
planner.addSession(s2);

console.log(s1.subject, "-", s1.getProgress(), "-", s1.status);
console.log(s2.subject, "-", s2.getProgress(), "-", s2.status);
console.log("Tổng giờ đã học:", planner.getTotalLoggedHours());
console.log("Môn đã hoàn thành:", planner.getCompletedSessions());
