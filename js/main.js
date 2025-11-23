// ------- Chart.js -------
const ctx = document.getElementById('trendChart');
document.addEventListener('DOMContentLoaded', () => {
  // كود Leaflet هنا
});

new Chart(ctx, {
  type: 'line',
  data: {
    labels: ['Sep 20','Sep 21','Sep 22','Sep 23','Sep 24'],
    datasets: [
      {
        label: 'pH',
        data: [6.4,6.1,6.3,6.2,6.8],
        borderColor: '#4771beff',
        backgroundColor: 'rgba(71, 129, 236, 0.08)',
        tension: 0.35
      },
      {
        label: 'Turbidity',
        data: [5,4.5,4.3,4.8,5.2],
        borderColor: '#9b521bff',
        backgroundColor: 'rgba(255,156,78,0.08)',
        tension: 0.35
      },
      {
        label: 'TDS',
        data: [2.7,2.8,2.6,2.7,3.1],
        borderColor: '#155833ff',
        backgroundColor: 'rgba(78,255,157,0.08)',
        tension: 0.35
      }
    ]
  },
  options:{
    responsive:true,
    scales:{
      x:{ ticks:{ color:'#515f6eff' } },
      y:{ ticks:{ color:'#516070ff' } }
    }
  }
});

// ------- Leaflet Map -------
const map = L.map('map').setView([30.0444,31.2357], 7);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 18,
}).addTo(map);

// نقاط التحذير
const dangerSpots = [
  [30.25,31.5],
  [29.95,31.2],
  [30.1,30.8]
];

dangerSpots.forEach(loc=>{
  L.circle(loc, {
    radius:18000,
    color:'#ff5a5a',
    fillColor:'#ff5a5a',
    fillOpacity:0.35
  }).addTo(map);
});

// ماركرات اختيارية
L.marker([30.25,31.5]).addTo(map).bindPopup('ارتفاع التعكر');
L.marker([29.95,31.2]).addTo(map).bindPopup('انخفاض pH');
L.marker([30.1,30.8]).addTo(map).bindPopup('ارتفاع TDS');

