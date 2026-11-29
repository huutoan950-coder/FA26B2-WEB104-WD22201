class Booking {
  constructor(id, customerName, pitchName, hours, pricePerHour) {
    this.id = id;
    this.customerName = customerName;
    this.pitchName = pitchName;
    this.hours = hours;
    this.pricePerHour = pricePerHour;
    this.status = "booked";
  }

  calculateFee() {
    return this.hours * this.pricePerHour;
  }

  extendHours(extraHours) {
    if (extraHours > 0) {
      this.hours += extraHours;
    }
  }

  cancelBooking() {
    this.status = "cancelled";
  }

  getSummary() {
    return `#${this.id} | ${this.customerName} | Sân: ${this.pitchName} | ${this.hours}h | Phí: ${this.calculateFee()} | Trạng thái: ${this.status}`;
  }
}

class PitchManager {
  constructor() {
    this.bookings = [];
  }

  addBooking(booking) {
    this.bookings.push(booking);
  }

  getRevenue() {
    let revenue = 0;
    for (const b of this.bookings) {
      if (b.status !== "cancelled") {
        revenue += b.calculateFee();
      }
    }
    return revenue;
  }

  listActiveBookings() {
    return this.bookings.filter((b) => b.status !== "cancelled");
  }
}

const manager = new PitchManager();
const b1 = new Booking("BK01", "Toàn", "Sân 7 người A", 1.5, 400000);
const b2 = new Booking("BK02", "Minh", "Sân 7 người B", 2, 400000);
b2.cancelBooking();
b1.extendHours(0.5);

manager.addBooking(b1);
manager.addBooking(b2);

console.log(b1.getSummary());
console.log("Lịch đang hoạt động:", manager.listActiveBookings());
console.log("Doanh thu:", manager.getRevenue());
