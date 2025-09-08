
  document.getElementById("seeMoreBtn").addEventListener("click", function() {
    const allCars = document.getElementById("allCarsSection");
    allCars.style.display = "block";
    allCars.scrollIntoView({ behavior: "smooth" }); // auto scroll ke bawah
    this.style.display = "none"; // sembunyikan tombol
  });
const track = document.getElementById('slides');
const slides = Array.from(document.querySelectorAll('.slide'));
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const previewTrack = document.getElementById('previewTrack');
let current = 0;

function buildPreviews(){
  previewTrack.innerHTML = "";
  const imgs = slides.map(s => s.querySelector('.heroVisual img').src);
  if(current>0){
    const left = document.createElement('div');
    left.className="previewItem left";
    left.innerHTML = `<img src="${imgs[current-1]}">`;
    previewTrack.appendChild(left);
  }
  if(current<slides.length-1){
    const right = document.createElement('div');
    right.className="previewItem right";
    right.innerHTML = `<img src="${imgs[current+1]}">`;
    previewTrack.appendChild(right);
  }
}

function update(){
  track.style.transform = `translateX(-${current * 100}%)`;
  slides.forEach((s,i)=>s.classList.toggle('active',i===current));
  prevBtn.disabled = current===0;
  nextBtn.disabled = current===slides.length-1;
  buildPreviews();
}

prevBtn.onclick = ()=>{ if(current>0){ current--; update(); } }
nextBtn.onclick = ()=>{ if(current<slides.length-1){ current++; update(); } }
document.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft') prevBtn.click();
  if(e.key==='ArrowRight') nextBtn.click();
});

update();
   // Data mobil
    const cars = [
      { 
        name: "Astra (Kuning)", 
        img: "img/astra-yellow.png",
        specs: {
          Mesin: "1.2L Turbo",
          Transmisi: "Manual",
          Tenaga: "110 HP",
          "Konsumsi BBM": "15 km/L",
          "Kapasitas Penumpang": "5 orang",
          "Fitur Utama": "Airbag, ABS, Bluetooth"
        }
      },
      { 
        name: "Astra (Hitam)", 
        img: "img/astra-black.png",
        specs: {
          Mesin: "1.2L Turbo",
          Transmisi: "Otomatis",
          Tenaga: "120 HP",
          "Konsumsi BBM": "14 km/L",
          "Kapasitas Penumpang": "5 orang",
          "Fitur Utama": "Airbag, ABS, Cruise Control"
        }
      },
      { 
        name: "Combo (Putih)", 
        img: "img/combo-white.png",
        specs: {
          Mesin: "1.5L Diesel",
          Transmisi: "Manual",
          Tenaga: "100 HP",
          "Konsumsi BBM": "18 km/L",
          "Kapasitas Penumpang": "7 orang",
          "Fitur Utama": "Dual Airbag, AC Double Blower"
        }
      },
      { 
        name: "Corsa (Hitam)", 
        img: "img/corsa-black.png",
        specs: {
          Mesin: "1.0L Petrol",
          Transmisi: "Otomatis",
          Tenaga: "95 HP",
          "Konsumsi BBM": "17 km/L",
          "Kapasitas Penumpang": "5 orang",
          "Fitur Utama": "Touchscreen, Bluetooth, Camera Parkir"
        }
      }
    ];

    let leftIndex = 0;
    let rightIndex = 1;

    function renderCars() {
      document.getElementById("leftImage").src = cars[leftIndex].img;
      document.getElementById("leftName").innerText = cars[leftIndex].name;

      document.getElementById("rightImage").src = cars[rightIndex].img;
      document.getElementById("rightName").innerText = cars[rightIndex].name;
    }

    function scrollCar(side, step) {
      if (side === "left") {
        leftIndex = (leftIndex + step + cars.length) % cars.length;
        if (leftIndex === rightIndex) leftIndex = (leftIndex + step + cars.length) % cars.length;
      } else {
        rightIndex = (rightIndex + step + cars.length) % cars.length;
        if (rightIndex === leftIndex) rightIndex = (rightIndex + step + cars.length) % cars.length;
      }
      renderCars();
    }

    function showComparison() {
      const leftCar = cars[leftIndex];
      const rightCar = cars[rightIndex];

      let rows = `
        <tr>
          <th>${leftCar.name}</th>
          <th>Spesifikasi</th>
          <th>${rightCar.name}</th>
        </tr>
      `;

      const allKeys = new Set([...Object.keys(leftCar.specs), ...Object.keys(rightCar.specs)]);
      allKeys.forEach(key => {
        rows += `
          <tr>
            <td>${leftCar.specs[key] || "-"}</td>
            <td class="spec-col">${key}</td>
            <td>${rightCar.specs[key] || "-"}</td>
          </tr>
        `;
      });

      document.getElementById("compareResult").innerHTML = `
        <table>${rows}</table>
      `;
      document.getElementById("compareResult").style.display = "block";
    }

    renderCars();