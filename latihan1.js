// class Product {
//     constructor(name) {
//         this.name = name;
//     }

//     display() {
//         console.log(`Produk: ${this.name}`);
//     }
// }

// class Clothing extends Product {
//     constructor(name, size) {
//         super(name);
//         this.size = size;
//     }

//     // Override method display()
//     display() {
//         console.log(`Produk: ${this.name}, Ukuran: ${this.size}`);
//     }
// }

// // Contoh penggunaan
// const p = new Product("Laptop");
// p.display(); // Produk: Laptop

// const c = new Clothing("Kaos", "L");
// c.display(); // Produk: Kaos, Ukuran: L






// class Ticket {
//     constructor(event, price) {
//         this.event = event;
//         this.price = price;
//     }

//     printTicket() {
//         console.log(`Event: ${this.event}, Harga: Rp${this.price}`);
//     }
// }

// class VIPTicket extends Ticket {
//     constructor(event, price) {
//         super(event, price);
//     }

//     // Override printTicket untuk tambahkan (VIP)
//     printTicket() {
//         console.log(`Event: ${this.event}, Harga: Rp${this.price} (VIP)`);
//     }
// }

// // Fungsi untuk buat tiket sesuai harga
// function createTicket(event, price) {
//     if (price > 100000) {
//         return new VIPTicket(event, price);
//     } else {
//         return new Ticket(event, price);
//     }
// }

// // Contoh penggunaan
// const tiket1 = createTicket("Konser Musik", 75000);
// tiket1.printTicket(); // Event: Konser Musik, Harga: Rp75000

// const tiket2 = createTicket("Konser Musik VIP", 150000);
// tiket2.printTicket(); // Event: Konser Musik VIP, Harga: Rp150000 (VIP)







// class Animal {
//     #energy = 0; // private property, hanya bisa diakses di dalam class

//     constructor() {
//         this.#energy = 0;
//     }

//     // Method untuk menambah energi lewat makan
//     eat(amount) {
//         this.#energy += amount;
//         if (this.#energy > 100) this.#energy = 100;
//         console.log(`Energi sekarang: ${this.#energy}`);
//     }

//     // Method untuk menambah energi lewat tidur
//     sleep(hours) {
//         this.#energy += hours * 5; // tiap jam tidur +5 energi
//         if (this.#energy > 100) this.#energy = 100;
//         console.log(`Energi sekarang: ${this.#energy}`);
//     }

//     // Getter untuk cek energi (karena property-nya private)
//     getEnergy() {
//         return this.#energy;
//     }
// }

// class Dog extends Animal {
//     // Override eat supaya tambah energi lebih cepat
//     eat(amount) {
//         super.eat(amount * 2); // energi naik 2x lipat dari normal
//     }
// }

// // Contoh penggunaan
// const myDog = new Dog();

// console.log("=== Makan ===");
// myDog.eat(10); // akan +20 energi

// console.log("=== Tidur ===");
// myDog.sleep(3); // +15 energi

// console.log(`Energi akhir: ${myDog.getEnergy()}`);




// class Account {
//     #balance = 0; // private property

//     constructor(initialBalance = 0) {
//         if (initialBalance < 0) {
//             throw new Error("Saldo awal tidak boleh negatif");
//         }
//         this.#balance = initialBalance;
//     }

//     deposit(amount) {
//         if (amount <= 0) {
//             console.log("Jumlah setoran harus lebih dari 0");
//             return;
//         }
//         this.#balance += amount;
//         console.log(`Setoran berhasil. Saldo sekarang: Rp${this.#balance}`);
//     }

//     withdraw(amount) {
//         if (amount <= 0) {
//             console.log("Jumlah penarikan harus lebih dari 0");
//             return;
//         }
//         if (this.#balance - amount < 0) {
//             console.log("Penarikan gagal. Saldo tidak boleh negatif.");
//             return;
//         }
//         this.#balance -= amount;
//         console.log(`Penarikan berhasil. Saldo sekarang: Rp${this.#balance}`);
//     }

//     getBalance() {
//         return this.#balance;
//     }
// }

// class SavingsAccount extends Account {
//     withdraw(amount) {
//         const maxWithdrawal = this.getBalance() * 0.5;
//         if (amount > maxWithdrawal) {
//             console.log(`Penarikan gagal. Maksimal penarikan adalah 50% dari saldo: Rp${maxWithdrawal}`);
//             return;
//         }
//         super.withdraw(amount);
//     }
// }

// // Contoh penggunaan
// const acc1 = new SavingsAccount(100000);

// acc1.deposit(50000);     // Saldo jadi 150000
// acc1.withdraw(80000);    // Gagal, karena > 50% saldo
// acc1.withdraw(70000);    // Berhasil, karena <= 50% saldo
// console.log(`Saldo akhir: Rp${acc1.getBalance()}`);







// class Account {
//     #balance = 0; // private property

//     constructor(initialBalance = 0) {
//         if (initialBalance < 0) {
//             throw new Error("Saldo awal tidak boleh negatif");
//         }
//         this.#balance = initialBalance;
//     }

//     deposit(amount) {
//         if (amount <= 0) {
//             console.log("Jumlah setoran harus lebih dari 0");
//             return;
//         }
//         this.#balance += amount;
//         console.log(`Setoran berhasil. Saldo sekarang: Rp${this.#balance}`);
//     }

//     withdraw(amount) {
//         if (amount <= 0) {
//             console.log("Jumlah penarikan harus lebih dari 0");
//             return;
//         }
//         if (this.#balance - amount < 0) {
//             console.log("Penarikan gagal. Saldo tidak boleh negatif.");
//             return;
//         }
//         this.#balance -= amount;
//         console.log(`Penarikan berhasil. Saldo sekarang: Rp${this.#balance}`);
//     }

//     getBalance() {
//         return this.#balance;
//     }
// }

// class SavingsAccount extends Account {
//     withdraw(amount) {
//         const maxWithdrawal = this.getBalance() * 0.5;
//         if (amount > maxWithdrawal) {
//             console.log(`Penarikan gagal. Maksimal penarikan adalah 50% dari saldo: Rp${maxWithdrawal}`);
//             return;
//         }
//         super.withdraw(amount);
//     }
// }

// // Contoh penggunaan
// const acc1 = new SavingsAccount(100000);

// acc1.deposit(50000);     // Saldo jadi 150000
// acc1.withdraw(80000);    // Gagal, karena > 50% saldo
// acc1.withdraw(70000);    // Berhasil, karena <= 50% saldo
// console.log(`Saldo akhir: Rp${acc1.getBalance()}`);











// class Vehicle {
//     #speed = 0; // private property

//     constructor() {
//         this.#speed = 0;
//     }

//     accelerate(amount) {
//         this.#speed += amount;
//         if (this.#speed > 180) this.#speed = 180; // batas maksimal
//     }

//     brake(amount) {
//         this.#speed -= amount;
//         if (this.#speed < 0) this.#speed = 0; // batas minimal
//     }

//     getSpeed() {
//         return this.#speed;
//     }
// }

// class Car extends Vehicle {
//     accelerate(amount) {
//         console.log("Car accelerating");
//         super.accelerate(amount);
//     }
// }

// // Contoh penggunaan
// const myCar = new Car();
// myCar.accelerate(50); // Car accelerating
// console.log(`Kecepatan sekarang: ${myCar.getSpeed()} km/jam`);

// myCar.accelerate(150); // akan terbatas di 180
// console.log(`Kecepatan sekarang: ${myCar.getSpeed()} km/jam`);

// myCar.brake(50);
// console.log(`Kecepatan sekarang: ${myCar.getSpeed()} km/jam`);










class Employee {
    #workingHours = 0; // private property

    constructor() {
        this.#workingHours = 0;
    }

    logHours(hours) {
        if (hours <= 0) {
            console.log("Jam kerja harus lebih dari 0");
            return;
        }
        this.#workingHours += hours;
        console.log(`Total jam kerja: ${this.#workingHours} jam`);
    }

    getWorkingHours() {
        return this.#workingHours;
    }
}

class RemoteEmployee extends Employee {
    logHours(hours) {
        if (hours > 8) {
            console.log("Exceeded daily work limit");
            return;
        }
        super.logHours(hours);
    }
}

// Contoh penggunaan
const emp1 = new RemoteEmployee();
emp1.logHours(5);  // ✅ Total jam kerja: 5 jam
emp1.logHours(9);  // ❌ Exceeded daily work limit
emp1.logHours(3);  // ✅ Total jam kerja: 8 jam

console.log(`Jam kerja total: ${emp1.getWorkingHours()} jam`);













// class Airplane {
//     #altitude = 0; // private property

//     constructor() {
//         this.#altitude = 0;
//     }

//     ascend(meters) {
//         this.#altitude += meters;
//         if (this.#altitude > 12000) this.#altitude = 12000; // batas maksimal
//     }

//     descend(meters) {
//         this.#altitude -= meters;
//         if (this.#altitude < 0) this.#altitude = 0; // batas minimal
//     }

//     getAltitude() {
//         return this.#altitude;
//     }
// }

// class Jet extends Airplane {
//     ascend(meters) {
//         super.ascend(meters * 2); // naik 2x lipat
//     }
// }

// // Contoh penggunaan
// const myJet = new Jet();
// myJet.ascend(3000); 
// console.log(`Ketinggian sekarang: ${myJet.getAltitude()} meter`); // 6000 meter

// myJet.ascend(4000); 
// console.log(`Ketinggian sekarang: ${myJet.getAltitude()} meter`); // 12000 meter (maksimal)

// myJet.descend(5000);
// console.log(`Ketinggian sekarang: ${myJet.getAltitude()} meter`); // 7000 meter











// class ParkingSpot {
//     #isOccupied = false; // private property

//     constructor() {
//         this.#isOccupied = false;
//     }

//     occupy() {
//         if (this.#isOccupied) {
//             console.log("Spot already occupied");
//             return;
//         }
//         this.#isOccupied = true;
//         console.log("Parking spot occupied");
//     }

//     vacate() {
//         if (!this.#isOccupied) {
//             console.log("Spot is already empty");
//             return;
//         }
//         this.#isOccupied = false;
//         console.log("Parking spot vacated");
//     }

//     isOccupied() {
//         return this.#isOccupied;
//     }
// }

// class ElectricParkingSpot extends ParkingSpot {
//     occupy(carType) {
//         if (carType !== "electric") {
//             console.log("Only electric cars allowed");
//             return;
//         }
//         super.occupy();
//     }
// }

// // Contoh penggunaan
// const spot1 = new ParkingSpot();
// spot1.occupy(); // Parking spot occupied
// spot1.vacate(); // Parking spot vacated

// const eSpot = new ElectricParkingSpot();
// eSpot.occupy("gasoline"); // Only electric cars allowed
// eSpot.occupy("electric"); // Parking spot occupied
// eSpot.occupy("electric"); // Spot already occupied












// class User {
//     #password; // private field

//     constructor(password) {
//         this.#password = password;
//     }

//     checkPassword(input) {
//         if (input === this.#password) {
//             console.log("Benar");
//         } else {
//             console.log("Salah");
//         }
//     }
// }

// // Contoh penggunaan
// const user1 = new User("rahasia123");

// user1.checkPassword("rahasia123"); // Benar
// user1.checkPassword("password");   // Salah












// class User {
//     #password; // private field

//     constructor(password) {
//         this.#password = password;
//     }

//     checkPassword(input) {
//         if (input === this.#password) {
//             console.log("Benar");
//         } else {
//             console.log("Salah");
//         }
//     }
// }

// // Contoh penggunaan
// const user1 = new User("rahasia123");

// user1.checkPassword("rahasia123"); // Benar
// user1.checkPassword("password");   // Salah

















// class Vehicle {
//     move() {
//         console.log("Kendaraan bergerak");
//     }
// }

// class Car extends Vehicle {
//     move() {
//         console.log("Mobil berjalan di jalan raya");
//     }
// }

// class Boat extends Vehicle {
//     move() {
//         console.log("Perahu berlayar di laut");
//     }
// }

// // Contoh penggunaan
// const v = new Vehicle();
// v.move(); // Kendaraan bergerak

// const c = new Car();
// c.move(); // Mobil berjalan di jalan raya

// const b = new Boat();
// b.move(); // Perahu berlayar di laut


















// class Order {
//     #status = "Pending"; // private field

//     constructor() {
//         this.#status = "Pending";
//     }

//     // Getter untuk membaca status
//     get status() {
//         return this.#status;
//     }

//     // Setter untuk mengubah status
//     set status(newStatus) {
//         if (newStatus === "Delivered" || newStatus === "Cancelled") {
//             this.#status = newStatus;
//             console.log(`Status berhasil diubah menjadi: ${this.#status}`);
//         } else {
//             console.log("Status tidak valid. Hanya 'Delivered' atau 'Cancelled' yang diperbolehkan.");
//         }
//     }
// }

// // Contoh penggunaan
// const order1 = new Order();
// console.log(order1.status); // Pending

// order1.status = "Delivered"; // Status berhasil diubah menjadi: Delivered
// console.log(order1.status); // Delivered

// order1.status = "In Progress"; // Status tidak valid
// console.log(order1.status); // Delivered










// class Payment {
//     #amount; // private field

//     constructor(amount) {
//         this.#amount = amount;
//     }

//     process() {
//         console.log(`Memproses pembayaran sebesar ${this.#amount}`);
//     }

//     // Getter untuk membaca amount dari subclass
//     getAmount() {
//         return this.#amount;
//     }
// }

// class CreditCardPayment extends Payment {
//     process() {
//         console.log(`Memproses pembayaran kartu kredit sebesar ${this.getAmount()}`);
//     }
// }

// // Contoh penggunaan
// const p1 = new Payment(500000);
// p1.process(); 
// // Memproses pembayaran sebesar 500000

// const p2 = new CreditCardPayment(750000);
// p2.process(); 
// // Memproses pembayaran kartu kredit sebesar 750000














class Account {
    #balance = 0; // private field

    constructor(initialBalance = 0) {
        if (initialBalance < 0) {
            throw new Error("Saldo awal tidak boleh negatif");
        }
        this.#balance = initialBalance;
    }

    showBalance() {
        console.log(`Saldo anda adalah: ${this.#balance}`);
    }

    // Getter agar subclass bisa membaca balance
    getBalance() {
        return this.#balance;
    }
}

class PremiumAccount extends Account {
    showBalance() {
        console.log(`Saldo anda adalah: ${this.getBalance()} (Akun Premium)`);
    }
}

// Contoh penggunaan
const acc1 = new Account(100000);
acc1.showBalance(); // Saldo anda adalah: 100000

const acc2 = new PremiumAccount(250000);
acc2.showBalance(); // Saldo anda adalah: 250000 (Akun Premium)
