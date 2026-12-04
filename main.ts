// Cerita Pendek Terbaik untuk Animasi AI
// Writes one complete short story in Indonesian to /output/entry.txt.
// Deterministic: fixed string literal, no network, no randomness, no time.
import { mkdirSync, writeFileSync } from "node:fs";

const story = `Setiap pagi, Sari menangkap suara di pasar dan menyimpannya dalam botol kaca. Tawa anak kecil, deru hujan di atap seng, denting becak yang lewat — semuanya ia tutup rapat sebelum sempat hilang. Botol-botol itu berderet di lapaknya, dan kalau digoyang, isinya berpendar seperti kunang-kunang. Orang-orang datang membeli botol untuk mengingat: suara ayah yang telah pergi, lagu pengantar tidur yang terlupa. Di rak paling bawah tersembunyi satu botol yang tak pernah ia jual, botol yang ia simpan untuk dirinya sendiri. Suatu sore, ibunya menatap Sari lama sekali, lalu bertanya pelan, "Kamu siapa?" Sari tidak menjawab. Ia pulang, mengambil botol itu, dan membukanya di dapur. Tawa ibunya dua puluh tahun lalu memenuhi ruangan seperti matahari sore yang tumpah, dan untuk sesaat dapur itu kembali seperti dulu. Ibunya terdiam. Lalu ia tersenyum. "Sari," katanya. "Kamu pulang."`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", story, "utf8");
