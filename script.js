const stations = [
  { id:"western-churchgate",name:"Churchgate",line:"Western",base:58 },
  { id:"western-marine-lines",name:"Marine Lines",line:"Western",base:61 },
  { id:"western-charni-road",name:"Charni Road",line:"Western",base:63 },
  { id:"western-grant-road",name:"Grant Road",line:"Western",base:64 },
  { id:"western-mumbai-central",name:"Mumbai Central",line:"Western",base:66 },
  { id:"western-mahalaxmi",name:"Mahalaxmi",line:"Western",base:65 },
  { id:"western-lower-parel",name:"Lower Parel",line:"Western",base:69 },
  { id:"western-prabhadevi",name:"Prabhadevi",line:"Western",base:70 },
  { id:"western-dadar",name:"Dadar",line:"Western",base:76 },
  { id:"western-matunga-road",name:"Matunga Road",line:"Western",base:69 },
  { id:"western-mahim",name:"Mahim",line:"Western",base:67 },
  { id:"western-bandra",name:"Bandra",line:"Western",base:72 },
  { id:"western-khar-road",name:"Khar Road",line:"Western",base:67 },
  { id:"western-santacruz",name:"Santacruz",line:"Western",base:69 },
  { id:"western-vile-parle",name:"Vile Parle",line:"Western",base:70 },
  { id:"western-andheri",name:"Andheri",line:"Western",base:78 },
  { id:"western-jogeshwari",name:"Jogeshwari",line:"Western",base:69 },
  { id:"western-ram-mandir",name:"Ram Mandir",line:"Western",base:63 },
  { id:"western-goregaon",name:"Goregaon",line:"Western",base:74 },
  { id:"western-malad",name:"Malad",line:"Western",base:72 },
  { id:"western-kandivali",name:"Kandivali",line:"Western",base:70 },
  { id:"western-borivali",name:"Borivali",line:"Western",base:76 },
  { id:"western-dahisar",name:"Dahisar",line:"Western",base:65 },
  { id:"western-mira-road",name:"Mira Road",line:"Western",base:71 },
  { id:"western-bhayandar",name:"Bhayandar",line:"Western",base:69 },
  { id:"western-naigaon",name:"Naigaon",line:"Western",base:61 },
  { id:"western-vasai-road",name:"Vasai Road",line:"Western",base:73 },
  { id:"western-nalasopara",name:"Nalasopara",line:"Western",base:76 },
  { id:"western-virar",name:"Virar",line:"Western",base:78 },
  { id:"western-vaitarna",name:"Vaitarna",line:"Western",base:56 },
  { id:"western-saphale",name:"Saphale",line:"Western",base:50 },
  { id:"western-kelve-road",name:"Kelve Road",line:"Western",base:48 },
  { id:"western-palghar",name:"Palghar",line:"Western",base:57 },
  { id:"western-umroli",name:"Umroli",line:"Western",base:47 },
  { id:"western-boisar",name:"Boisar",line:"Western",base:59 },

  { id:"central-csmt",name:"CSMT",line:"Central",base:74 },
  { id:"central-masjid",name:"Masjid",line:"Central",base:63 },
  { id:"central-sandhurst-road",name:"Sandhurst Road",line:"Central",base:66 },
  { id:"central-byculla",name:"Byculla",line:"Central",base:69 },
  { id:"central-chinchpokli",name:"Chinchpokli",line:"Central",base:61 },
  { id:"central-currey-road",name:"Currey Road",line:"Central",base:64 },
  { id:"central-parel",name:"Parel",line:"Central",base:68 },
  { id:"central-dadar",name:"Dadar",line:"Central",base:80 },
  { id:"central-matunga",name:"Matunga",line:"Central",base:69 },
  { id:"central-sion",name:"Sion",line:"Central",base:73 },
  { id:"central-kurla",name:"Kurla",line:"Central",base:82 },
  { id:"central-vidyavihar",name:"Vidyavihar",line:"Central",base:66 },
  { id:"central-ghatkopar",name:"Ghatkopar",line:"Central",base:79 },
  { id:"central-vikhroli",name:"Vikhroli",line:"Central",base:68 },
  { id:"central-kanjurmarg",name:"Kanjurmarg",line:"Central",base:65 },
  { id:"central-bhandup",name:"Bhandup",line:"Central",base:70 },
  { id:"central-nahur",name:"Nahur",line:"Central",base:61 },
  { id:"central-mulund",name:"Mulund",line:"Central",base:68 },
  { id:"central-thane",name:"Thane",line:"Central",base:80 },
  { id:"central-kalwa",name:"Kalwa",line:"Central",base:67 },
  { id:"central-mumbra",name:"Mumbra",line:"Central",base:70 },
  { id:"central-diva",name:"Diva",line:"Central",base:68 },
  { id:"central-kopar",name:"Kopar",line:"Central",base:61 },
  { id:"central-dombivli",name:"Dombivli",line:"Central",base:78 },
  { id:"central-thakurli",name:"Thakurli",line:"Central",base:65 },
  { id:"central-kalyan",name:"Kalyan",line:"Central",base:82 },
  { id:"central-shahad",name:"Shahad",line:"Central",base:61 },
  { id:"central-ambivli",name:"Ambivli",line:"Central",base:53 },
  { id:"central-titwala",name:"Titwala",line:"Central",base:59 },
  { id:"central-khadavli",name:"Khadavli",line:"Central",base:48 },
  { id:"central-vashind",name:"Vashind",line:"Central",base:46 },
  { id:"central-asangaon",name:"Asangaon",line:"Central",base:51 },
  { id:"central-kasara",name:"Kasara",line:"Central",base:49 },

  { id:"harbour-csmt",name:"CSMT",line:"Harbour",base:75 },
  { id:"harbour-masjid",name:"Masjid",line:"Harbour",base:65 },
  { id:"harbour-sandhurst-road",name:"Sandhurst Road",line:"Harbour",base:67 },
  { id:"harbour-dockyard-road",name:"Dockyard Road",line:"Harbour",base:61 },
  { id:"harbour-reay-road",name:"Reay Road",line:"Harbour",base:58 },
  { id:"harbour-cotton-green",name:"Cotton Green",line:"Harbour",base:60 },
  { id:"harbour-sewri",name:"Sewri",line:"Harbour",base:63 },
  { id:"harbour-wadala-road",name:"Wadala Road",line:"Harbour",base:72 },
  { id:"harbour-gtb-nagar",name:"GTB Nagar",line:"Harbour",base:61 },
  { id:"harbour-chunabhatti",name:"Chunabhatti",line:"Harbour",base:62 },
  { id:"harbour-kurla",name:"Kurla",line:"Harbour",base:79 },
  { id:"harbour-tilak-nagar",name:"Tilak Nagar",line:"Harbour",base:67 },
  { id:"harbour-chembur",name:"Chembur",line:"Harbour",base:72 },
  { id:"harbour-govandi",name:"Govandi",line:"Harbour",base:68 },
  { id:"harbour-mankhurd",name:"Mankhurd",line:"Harbour",base:64 },
  { id:"harbour-vashi",name:"Vashi",line:"Harbour",base:75 },
  { id:"harbour-sanpada",name:"Sanpada",line:"Harbour",base:68 },
  { id:"harbour-juinagar",name:"Juinagar",line:"Harbour",base:62 },
  { id:"harbour-nerul",name:"Nerul",line:"Harbour",base:71 },
  { id:"harbour-seawoods",name:"Seawoods-Darave",line:"Harbour",base:67 },
  { id:"harbour-belapur",name:"Belapur CBD",line:"Harbour",base:69 },
  { id:"harbour-kharghar",name:"Kharghar",line:"Harbour",base:70 },
  { id:"harbour-mansarovar",name:"Mansarovar",line:"Harbour",base:62 },
  { id:"harbour-khandeshwar",name:"Khandeshwar",line:"Harbour",base:64 },
  { id:"harbour-panvel",name:"Panvel",line:"Harbour",base:76 },

  { id:"harbour-mahim",name:"Mahim",line:"Harbour",base:64 },
  { id:"harbour-bandra",name:"Bandra",line:"Harbour",base:70 },
  { id:"harbour-khar-road",name:"Khar Road",line:"Harbour",base:64 },
  { id:"harbour-santacruz",name:"Santacruz",line:"Harbour",base:67 },
  { id:"harbour-vile-parle",name:"Vile Parle",line:"Harbour",base:66 },
  { id:"harbour-andheri",name:"Andheri",line:"Harbour",base:76 },
  { id:"harbour-jogeshwari",name:"Jogeshwari",line:"Harbour",base:65 },
  { id:"harbour-ram-mandir",name:"Ram Mandir",line:"Harbour",base:60 },
  { id:"harbour-goregaon",name:"Goregaon",line:"Harbour",base:72 },

  { id:"trans-thane",name:"Thane",line:"Trans-Harbour",base:78 },
  { id:"trans-airoli",name:"Airoli",line:"Trans-Harbour",base:63 },
  { id:"trans-rabale",name:"Rabale",line:"Trans-Harbour",base:58 },
  { id:"trans-ghansoli",name:"Ghansoli",line:"Trans-Harbour",base:61 },
  { id:"trans-koparkhairane",name:"Koparkhairane",line:"Trans-Harbour",base:65 },
  { id:"trans-turbhe",name:"Turbhe",line:"Trans-Harbour",base:64 },
  { id:"trans-sanpada",name:"Sanpada",line:"Trans-Harbour",base:68 },
  { id:"trans-vashi",name:"Vashi",line:"Trans-Harbour",base:73 },
  { id:"trans-juinagar",name:"Juinagar",line:"Trans-Harbour",base:61 },
  { id:"trans-nerul",name:"Nerul",line:"Trans-Harbour",base:69 },
  { id:"trans-seawoods",name:"Seawoods-Darave",line:"Trans-Harbour",base:66 },
  { id:"trans-belapur",name:"Belapur CBD",line:"Trans-Harbour",base:68 },
  { id:"trans-kharghar",name:"Kharghar",line:"Trans-Harbour",base:69 },
  { id:"trans-mansarovar",name:"Mansarovar",line:"Trans-Harbour",base:61 },
  { id:"trans-khandeshwar",name:"Khandeshwar",line:"Trans-Harbour",base:63 },
  { id:"trans-panvel",name:"Panvel",line:"Trans-Harbour",base:74 }
];

const timePressure = {
  7:0.78,
  8:0.95,
  9:0.90,
  10:0.62,
  12:0.48,
  14:0.42,
  16:0.58,
  18:0.91,
  19:1.00,
  20:0.90,
  21:0.68
};

const weatherImpact = {
  clear:0,
  cloudy:4,
  rain:10,
  "heavy-rain":18
};

const weatherLabels = {
  clear:"Clear",
  cloudy:"Cloudy",
  rain:"Rain",
  "heavy-rain":"Heavy Rain"
};

let anomalyData = [];
let modelMetrics = null;

const stationSelect = document.getElementById("stationSelect");
const timeSelect = document.getElementById("timeSelect");
const weatherSelect = document.getElementById("weatherSelect");

const forecastButton =
  document.getElementById("forecastBtn") ||
  document.getElementById("generateForecast");

async function loadModelData() {
  try {
    const metricsResponse = await fetch(
      "./model/model_metrics.json?cache=" + Date.now()
    );

    if (!metricsResponse.ok) {
      throw new Error(`Metrics request failed: ${metricsResponse.status}`);
    }

    const metricsText = await metricsResponse.text();
    modelMetrics = JSON.parse(metricsText);

    console.log("MumbaiPulse model metrics loaded:", modelMetrics);
  } catch (error) {
    console.warn("Model metrics unavailable:", error);
  }

  try {
    const anomalyResponse = await fetch(
      "./model/anomaly_results.json?cache=" + Date.now()
    );

    if (!anomalyResponse.ok) {
      throw new Error(`Anomaly request failed: ${anomalyResponse.status}`);
    }

    const anomalyText = await anomalyResponse.text();
    anomalyData = JSON.parse(anomalyText);

    console.log(
      "MumbaiPulse anomaly data loaded:",
      anomalyData.length,
      "records"
    );
  } catch (error) {
    console.warn("Anomaly data unavailable:", error);
  }

  updateModelMetrics();
  updateAnomalyMonitor();
}

function updateModelMetrics() {
  const maeElement = document.getElementById("modelMAE");
  const r2Element = document.getElementById("modelR2");
  const recordsElement = document.getElementById("modelRecords");

  if (!modelMetrics) {
    if (maeElement) maeElement.textContent = "Unavailable";
    if (r2Element) r2Element.textContent = "Unavailable";
    if (recordsElement) recordsElement.textContent = "Unavailable";
    return;
  }

  const mae =
    modelMetrics.mae ??
    modelMetrics.MAE ??
    modelMetrics.mean_absolute_error;

  const r2 =
    modelMetrics.r2_score ??
    modelMetrics.r2 ??
    modelMetrics.R2 ??
    modelMetrics.R2_score;

  const trainingRows =
    Number(
      modelMetrics.training_rows ??
      modelMetrics.train_rows ??
      0
    );

  const testingRows =
    Number(
      modelMetrics.testing_rows ??
      modelMetrics.test_rows ??
      0
    );

  const totalRecords =
    modelMetrics.total_records ??
    modelMetrics.records ??
    (trainingRows + testingRows);

  if (maeElement) {
    maeElement.textContent =
      mae !== undefined && mae !== null
        ? Number(mae).toFixed(2)
        : "Unavailable";
  }

  if (r2Element) {
    r2Element.textContent =
      r2 !== undefined && r2 !== null
        ? Number(r2).toFixed(3)
        : "Unavailable";
  }

  if (recordsElement) {
    recordsElement.textContent = totalRecords;
  }
}

function updateAnomalyMonitor() {
  if (!Array.isArray(anomalyData)) {
    return;
  }

  const anomalyCount = anomalyData.filter(
    item =>
      item.anomaly === true ||
      item.anomaly === 1 ||
      item.anomaly === -1
  ).length;

  const normalCount = anomalyData.length - anomalyCount;

  const anomalyCountElement =
    document.getElementById("anomalyCount");

  const normalCountElement =
    document.getElementById("normalCount");

  if (anomalyCountElement) {
    anomalyCountElement.textContent = anomalyCount;
  }

  if (normalCountElement) {
    normalCountElement.textContent = normalCount;
  }

  const signalsContainer =
    document.getElementById("recentSignals");

  if (!signalsContainer || anomalyData.length === 0) {
    return;
  }

  const anomalies = anomalyData
    .filter(
      item =>
        item.anomaly === true ||
        item.anomaly === 1 ||
        item.anomaly === -1
    )
    .sort(
      (a, b) =>
        Number(a.anomaly_score ?? 0) -
        Number(b.anomaly_score ?? 0)
    )
    .slice(0, 5);

  signalsContainer.innerHTML = anomalies
    .map(
      item => `
        <div class="signal-item">
          <div>
            <strong>${item.station ?? "Unknown Station"}</strong>
            <span>
              ${item.line ?? "Unknown Line"} Line · ${item.hour ?? "--"}:00
            </span>
          </div>
          <div class="signal-risk">
            ANOMALY
          </div>
        </div>
      `
    )
    .join("");
}

function populateStations() {
  if (!stationSelect) return;

  stationSelect.innerHTML = "";

  const grouped = {
    Western: [],
    Central: [],
    Harbour: [],
    "Trans-Harbour": []
  };

  stations.forEach(station => {
    grouped[station.line].push(station);
  });

  Object.entries(grouped).forEach(
    ([line, lineStations]) => {
      const group = document.createElement("optgroup");
      group.label = `${line} Line`;

      lineStations.forEach(station => {
        const option =
          document.createElement("option");

        option.value = station.id;
        option.textContent = station.name;

        group.appendChild(option);
      });

      stationSelect.appendChild(group);
    }
  );
}

function getSelectedStation() {
  return stations.find(
    station => station.id === stationSelect.value
  );
}

function calculateForecast(
  station,
  hour,
  weather
) {
  let score =
    station.base *
      (timePressure[hour] || 0.5) +
    weatherImpact[weather];

  if (hour >= 18 && hour <= 20) {
    score += 7;
  }

  if (
    station.line === "Harbour" ||
    station.line === "Trans-Harbour"
  ) {
    score += 2;
  }

  score = Math.round(
    Math.max(
      18,
      Math.min(96, score)
    )
  );

  let risk = "LOW";

  if (score >= 72) {
    risk = "HIGH";
  } else if (score >= 50) {
    risk = "MEDIUM";
  }

  return {
    score,
    risk
  };
}

function getRecommendation(
  score,
  weather,
  hour,
  line
) {
  if (score >= 80) {
    return `Very high congestion expected on the ${line} Line. Consider travelling outside peak hours if possible.`;
  }

  if (
    score >= 65 &&
    weather === "heavy-rain"
  ) {
    return "High crowd and weather pressure detected. Allow extra travel time and expect slower movement.";
  }

  if (
    score >= 65 &&
    hour >= 18
  ) {
    return "Evening peak conditions are likely. Consider an earlier departure or alternate route.";
  }

  if (score >= 50) {
    return "Moderate congestion expected. Keep some buffer time for your journey.";
  }

  return "Conditions look relatively manageable for this time window.";
}

function updateForecast() {
  if (
    !stationSelect ||
    !timeSelect ||
    !weatherSelect
  ) {
    return;
  }

  const station = getSelectedStation();
  const hour = Number(timeSelect.value);
  const weather = weatherSelect.value;

  if (!station) return;

  const result = calculateForecast(
    station,
    hour,
    weather
  );

  const crowdScore =
    document.getElementById("crowdScore");

  const riskBadge =
    document.getElementById("riskBadge");

  const riskProgress =
    document.getElementById("riskProgress");

  const resultStation =
    document.getElementById("resultStation");

  const resultTime =
    document.getElementById("resultTime");

  const resultLine =
    document.getElementById("resultLine");

  const resultWeather =
    document.getElementById("resultWeather");

  const recommendation =
    document.getElementById("recommendation");

  if (crowdScore) {
    crowdScore.textContent =
      result.score;
  }

  if (riskBadge) {
    riskBadge.textContent =
      result.risk;

    riskBadge.className =
      `risk-badge ${result.risk.toLowerCase()}`;
  }

  if (riskProgress) {
    riskProgress.style.width =
      `${result.score}%`;
  }

  if (resultStation) {
    resultStation.textContent =
      station.name;
  }

  if (resultTime) {
    resultTime.textContent =
      `${hour}:00`;
  }

  if (resultLine) {
    resultLine.textContent =
      `${station.line} Line`;
  }

  if (resultWeather) {
    resultWeather.textContent =
      weatherLabels[weather];
  }

  if (recommendation) {
    recommendation.textContent =
      getRecommendation(
        result.score,
        weather,
        hour,
        station.line
      );
  }

  updateCurrentSignal(
    result.score
  );
}

function updateCurrentSignal(score) {
  const signalValue =
    document.getElementById(
      "currentSignal"
    );

  const signalLabel =
    document.getElementById(
      "currentSignalLabel"
    );

  if (signalValue) {
    signalValue.textContent =
      score;
  }

  if (signalLabel) {
    if (score >= 72) {
      signalLabel.textContent =
        "High transit pressure";
    } else if (score >= 50) {
      signalLabel.textContent =
        "Moderate transit pressure";
    } else {
      signalLabel.textContent =
        "Low transit pressure";
    }
  }
}

function createHourlyChart() {
  const canvas =
    document.getElementById(
      "crowdChart"
    );

  if (
    !canvas ||
    typeof Chart === "undefined"
  ) {
    return;
  }

  const ctx =
    canvas.getContext("2d");

  new Chart(ctx, {
    type: "line",

    data: {
      labels: [
        "6 AM",
        "7 AM",
        "8 AM",
        "9 AM",
        "10 AM",
        "11 AM",
        "12 PM",
        "1 PM",
        "2 PM",
        "3 PM",
        "4 PM",
        "5 PM",
        "6 PM",
        "7 PM",
        "8 PM",
        "9 PM",
        "10 PM"
      ],

      datasets: [
        {
          label: "Crowd intensity",

          data: [
            34,
            62,
            88,
            82,
            57,
            48,
            43,
            40,
            42,
            47,
            55,
            68,
            84,
            92,
            87,
            69,
            48
          ],

          borderWidth: 3,
          pointRadius: 3,
          pointHoverRadius: 6,
          tension: 0.35,
          fill: false
        }
      ]
    },

    options: {
      responsive: true,
      maintainAspectRatio: false,

      interaction: {
        intersect: false,
        mode: "index"
      },

      plugins: {
        legend: {
          display: false
        },

        tooltip: {
          callbacks: {
            label: context =>
              ` Crowd intensity: ${context.raw}/100`
          }
        }
      },

      scales: {
        y: {
          min: 0,
          max: 100,

          grid: {
            color:
              "rgba(255,255,255,0.08)"
          }
        },

        x: {
          grid: {
            display: false
          }
        }
      }
    }
  });
}

function setupInteractions() {
  if (stationSelect) {
    stationSelect.addEventListener(
      "change",
      updateForecast
    );
  }

  if (timeSelect) {
    timeSelect.addEventListener(
      "change",
      updateForecast
    );
  }

  if (weatherSelect) {
    weatherSelect.addEventListener(
      "change",
      updateForecast
    );
  }

  if (forecastButton) {
    forecastButton.addEventListener(
      "click",
      updateForecast
    );
  }

  document
    .querySelectorAll(
      'a[href^="#"]'
    )
    .forEach(link => {
      link.addEventListener(
        "click",
        event => {
          const target =
            document.querySelector(
              link.getAttribute(
                "href"
              )
            );

          if (target) {
            event.preventDefault();

            target.scrollIntoView({
              behavior: "smooth",
              block: "start"
            });
          }
        }
      );
    });
}

async function init() {
  populateStations();
  setupInteractions();
  createHourlyChart();
  updateForecast();
  await loadModelData();
}

init();