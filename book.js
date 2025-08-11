// class Book {
//     constructor(title, author) {
//       this.title = title;
//       this.author = author;
//     }

//     info() {
//         console.log(`${this.title} oleh ${this.author}, ukuran file: ${this.fileSize}MB`);
//     }
// }
// class Ebook extends Book {
//     // #fileSize = 0;
//     constructor(title, author, fileSize) {
//       super(title, author);
//       this.fileSize = fileSize;
//     }
// }

// const buku = new Book("Laskar Pelangi", "Andrea Hirata")
// buku.info();
// const ebook = new Ebook("Laskar Pelangi", "Andrea Hirata", "30")
// ebook.info();





// class HotemROom {
//     #isBooked = false;

//     bookRoom() {
//         this.#isBooked = true;
//     }

//     checkStatus(){
//         console.log('${this.isBooked} ? "Kamar sudah dipesan" : "Kamar masih tersedia"');
//     }
// }


