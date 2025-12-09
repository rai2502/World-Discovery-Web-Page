document.addEventListener("DOMContentLoaded", () => {

    // Informações sobre os continentes
    const continentInfo = {
        "América do Norte": {
            rio: "Rio Mississippi",
            montanha: "Monte Denali",
            pontos: "Grand Canyon, Cataratas do Niágara, Estátua da Liberdade"
        },
        "América do Sul": {
            rio: "Rio Amazonas",
            montanha: "Aconcágua",
            pontos: "Machu Picchu, Cataratas do Iguaçu, Galápagos"
        },
        "Europa": {
            rio: "Rio Danúbio",
            montanha: "Mont Blanc",
            pontos: "Torre Eiffel, Coliseu, Acrópole de Atenas"
        },
        "África": {
            rio: "Rio Nilo",
            montanha: "Monte Kilimanjaro",
            pontos: "Pirâmides de Gizé, Serengeti"
        },
        "Ásia": {
            rio: "Rio Yangtzé",
            montanha: "Monte Everest",
            pontos: "Grande Muralha, Taj Mahal, Petra"
        },
        "Austrália e Oceania": {
            rio: "Rio Murray",
            montanha: "Monte Kosciuszko",
            pontos: "Grande Barreira de Corais, Uluru, Sydney Opera House"
        }
    };

    // Exibe informações do continente
    function showContinentInfo(name) {
        const info = continentInfo[name];

        if (!info) {
            alert("Informações não encontradas.");
            return;
        }

        alert(
            `🌍 Continente: ${name}\n\n` +
            `🏞️ Rio famoso: ${info.rio}\n` +
            `⛰️ Montanha famosa: ${info.montanha}\n` +
            `⭐ Pontos turísticos: ${info.pontos}`
        );
    }

    // Clique nos continentes do mapa
    document.querySelectorAll("area").forEach(area => {
        area.addEventListener("click", () => {
            const continent = area.title;
            showContinentInfo(continent);
        });
    });

    // Função para determinar continente pela localização (bem aproximado)
    function determineContinent(lat, lon) {

        if (lat > 15 && lat < 70 && lon < -30 && lon > -170) {
            return "América do Norte";
        }
        if (lat < 15 && lat > -60 && lon < -30 && lon > -90) {
            return "América do Sul";
        }
        if (lat > 35 && lat < 70 && lon > -10 && lon < 40) {
            return "Europa";
        }
        if (lat > -35 && lat < 35 && lon > -20 && lon < 50) {
            return "África";
        }
        if (lat > 5 && lat < 80 && lon > 40 && lon < 180) {
            return "Ásia";
        }
        if (lat < -10 && lat > -50 && lon > 110 && lon < 180) {
            return "Austrália e Oceania";
        }

        return null;
    }

    // Clique no botão de geolocalização
    const button = document.getElementById("getLocation");

    button.addEventListener("click", () => {
        if (!navigator.geolocation) {
            alert("Seu navegador não suporta geolocalização.");
            return;
        }

        navigator.geolocation.getCurrentPosition(
            position => {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;

                const continent = determineContinent(lat, lon);

                if (!continent) {
                    alert("Não foi possível determinar o continente.");
                    return;
                }

                showContinentInfo(continent);
            },
            err => {
                alert("Erro ao obter localização: " + err.message);
            }
        );
    });

});
