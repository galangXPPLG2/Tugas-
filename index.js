//PROGRAM PREDIKAT NILAI
let nilai = 90

if (nilai >= 90){
    console.log("Peringkat A");
}else if (nilai >= 80){
    console.log("Peringkat B");
}else if (nilai >= 70){
    console.log("Peringkat C");
}else if (nilai >= 60){
    console.log("Peringkat D");
} else {
    console.log("di do");
}

//DAFTAR SISWA
let siswa = ["Galang", "Arbi", "Aksa"]
for(let i = 0; i < siswa.length; i++){
    console.log(`Siswa ke ${i + 1} : ${siswa[i]}`);
    
}

//MENU APLIKASI
let kegiatan = `Menu logini`

switch (true) {
    case kegiatan == `Menu setting`:
    console.log(`Menu setting`);
        break;
    
    case kegiatan == `Menu Login`:
    console.log(kegiatan);
        break;

    case kegiatan == `Menu Search`:
    console.log(`Menu Search`);
        break;

    case kegiatan == `Menu `:
    console.log(`Menu Search`);
        break;
    default:
        console.log("Not Found");
        break;
}