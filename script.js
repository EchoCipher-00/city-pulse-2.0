
        // Sample data for locations
        const locations = [
            {
                id: 1,
                name: "Panchavati Karanja",
                lat: 20.0106,
                lng: 73.7732,
                population: 12500,
                growth: 12.5,
                projects: 8,
                density: 4200,
                description: "A bustling commercial area with mixed residential and commercial properties. Significant growth in retail establishments over the past 5 years.",
                color: '#8B0000' // Dark Red - Very crowded
            },
            {
                id: 2,
                name: "Gangapur Road",
                lat: 20.0054,
                lng: 73.7815,
                population: 8500,
                growth: 8.2,
                projects: 12,
                density: 3200,
                description: "Main arterial road with recent infrastructure improvements. Residential area with growing commercial activity.",
                color: '#FFD700' // Yellow - Moderately crowded
            },
            {
                id: 3,
                name: "Nashik Road",
                lat: 20.0089,
                lng: 73.7623,
                population: 10200,
                growth: 10.8,
                projects: 6,
                density: 3800,
                description: "Historic area with railway connectivity. Experiencing residential redevelopment and commercial growth.",
                color: '#8B0000' // Dark Red - Very crowded
            },
            {
                id: 4,
                name: "CIDCO",
                lat: 20.0187,
                lng: 73.7634,
                population: 7200,
                growth: 15.3,
                projects: 15,
                density: 2800,
                description: "Planned residential area with modern amenities. Rapid development with new housing projects.",
                color: '#1E90FF' // Blue - Less crowded
            },
            {
                id: 5,
                name: "Satpur",
                lat: 20.0245,
                lng: 73.7721,
                population: 6800,
                growth: 18.7,
                projects: 20,
                density: 2400,
                description: "Industrial area with growing residential neighborhoods. Infrastructure development ongoing.",
                color: '#1E90FF' // Blue - Less crowded
            }
        ];

        // Initialize map
        const map = L.map('map').setView([20.005, 73.77], 13);
        
        // Add tile layer
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(map);

        // Add markers for each location
        const markers = [];
        locations.forEach(location => {
            const marker = L.circleMarker([location.lat, location.lng], {
                color: location.color,
                fillColor: location.color,
                fillOpacity: 0.7,
                radius: 10
            }).addTo(map);
            
            marker.bindPopup(`
                <strong>${location.name}</strong><br>
                Population: ${location.population.toLocaleString()}<br>
                Growth: ${location.growth}%<br>
                <button onclick="showLocationDetails(${location.id})">View Details</button>
            `);
            
            marker.locationId = location.id;
            markers.push(marker);
        });

        // Initialize charts
        const populationCtx = document.getElementById('populationChart').getContext('2d');
        const infrastructureCtx = document.getElementById('infrastructureChart').getContext('2d');
        const urbanGrowthCtx = document.getElementById('urbanGrowthChart').getContext('2d');
        
        const populationChart = new Chart(populationCtx, {
            type: 'line',
            data: {
                labels: ['2011', '2013', '2015', '2017', '2019', '2021', '2023', '2025'],
                datasets: [{
                    label: 'Population',
                    data: [158000, 168500, 179200, 190500, 202800, 216300, 231000, 247500],
                    borderColor: '#3498db',
                    backgroundColor: 'rgba(52, 152, 219, 0.1)',
                    fill: true,
                    tension: 0.3
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Population Growth Trend'
                    }
                }
            }
        });
        
        const infrastructureChart = new Chart(infrastructureCtx, {
            type: 'bar',
            data: {
                labels: ['2011', '2013', '2015', '2017', '2019', '2021', '2023', '2025'],
                datasets: [{
                    label: 'Infrastructure Projects',
                    data: [12, 15, 18, 22, 28, 35, 42, 50],
                    backgroundColor: '#2ecc71'
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Infrastructure Development Over Time'
                    }
                }
            }
        });
        
        const urbanGrowthChart = new Chart(urbanGrowthCtx, {
            type: 'bar',
            data: {
                labels: ['2011', '2013', '2015', '2017', '2019', '2021', '2023', '2025'],
                datasets: [
                    {
                        label: 'Residential Area (km²)',
                        data: [8.2, 8.7, 9.4, 10.2, 11.1, 12.3, 13.6, 15.2],
                        backgroundColor: '#9b59b6'
                    },
                    {
                        label: 'Commercial Area (km²)',
                        data: [2.1, 2.3, 2.6, 2.9, 3.3, 3.8, 4.4, 5.1],
                        backgroundColor: '#e74c3c'
                    }
                ]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Urban Expansion by Land Use'
                    }
                },
                scales: {
                    x: {
                        stacked: true
                    },
                    y: {
                        stacked: true
                    }
                }
            }
        });

        // Search functionality
        const locationSearch = document.getElementById('locationSearch');
        const searchResults = document.getElementById('searchResults');
        
        locationSearch.addEventListener('input', function() {
            const query = this.value.toLowerCase();
            if (query.length < 2) {
                searchResults.style.display = 'none';
                return;
            }
            
            const filteredLocations = locations.filter(loc => 
                loc.name.toLowerCase().includes(query)
            );
            
            displaySearchResults(filteredLocations);
        });
        
        function displaySearchResults(results) {
            searchResults.innerHTML = '';
            
            if (results.length === 0) {
                searchResults.innerHTML = '<div class="search-result-item">No locations found</div>';
            } else {
                results.forEach(location => {
                    const item = document.createElement('div');
                    item.className = 'search-result-item';
                    item.textContent = location.name;
                    item.addEventListener('click', () => {
                        locationSearch.value = location.name;
                        searchResults.style.display = 'none';
                        
                        // Highlight and center the location on the map
                        const marker = markers.find(m => m.locationId === location.id);
                        if (marker) {
                            map.setView([location.lat, location.lng], 15);
                            marker.openPopup();
                        }
                    });
                    searchResults.appendChild(item);
                });
            }
            
            searchResults.style.display = 'block';
        }
        
        // Close search results when clicking outside
        document.addEventListener('click', function(e) {
            if (!locationSearch.contains(e.target) && !searchResults.contains(e.target)) {
                searchResults.style.display = 'none';
            }
        });

        // Comparison functionality
        let comparisonMode = false;
        const selectedLocations = [];
        const compareModeBtn = document.getElementById('compareModeBtn');
        const selectedForComparison = document.getElementById('selectedForComparison');
        const comparisonList = document.getElementById('comparisonList');
        const runComparison = document.getElementById('runComparison');
        const clearComparison = document.getElementById('clearComparison');
        const comparisonPanel = document.getElementById('comparisonPanel');
        const comparisonResults = document.getElementById('comparisonResults');
        const closeComparison = document.getElementById('closeComparison');
        
        compareModeBtn.addEventListener('click', function() {
            comparisonMode = !comparisonMode;
            this.textContent = comparisonMode ? 'Exit Comparison Mode' : 'Compare Locations';
            this.style.background = comparisonMode ? '#e74c3c' : '#3498db';
            selectedForComparison.style.display = comparisonMode ? 'block' : 'none';
            
            if (!comparisonMode) {
                selectedLocations.length = 0;
                updateComparisonList();
            }
        });
        
        map.on('popupopen', function(e) {
            if (!comparisonMode) return;
            
            const marker = e.popup._source;
            const locationId = marker.locationId;
            
            if (!selectedLocations.includes(locationId)) {
                selectedLocations.push(locationId);
                updateComparisonList();
            }
        });
        
        function updateComparisonList() {
            comparisonList.innerHTML = '';
            
            selectedLocations.forEach(id => {
                const location = locations.find(loc => loc.id === id);
                const li = document.createElement('li');
                li.innerHTML = `${location.name} <span class="remove-comparison" data-id="${id}">✕</span>`;
                comparisonList.appendChild(li);
            });
            
            // Add event listeners to remove buttons
            document.querySelectorAll('.remove-comparison').forEach(btn => {
                btn.addEventListener('click', function() {
                    const id = parseInt(this.getAttribute('data-id'));
                    const index = selectedLocations.indexOf(id);
                    if (index > -1) {
                        selectedLocations.splice(index, 1);
                        updateComparisonList();
                    }
                });
            });
        }
        
        runComparison.addEventListener('click', function() {
            if (selectedLocations.length < 2) {
                alert('Please select at least 2 locations to compare');
                return;
            }
            
            comparisonResults.innerHTML = '';
            
            selectedLocations.forEach(id => {
                const location = locations.find(loc => loc.id === id);
                const card = document.createElement('div');
                card.className = 'comparison-card';
                card.innerHTML = `
                    <h4>${location.name}</h4>
                    <div class="comparison-stats">
                        <div class="comparison-stat">
                            <div class="value">${location.population.toLocaleString()}</div>
                            <div class="label">Population</div>
                        </div>
                        <div class="comparison-stat">
                            <div class="value">${location.growth}%</div>
                            <div class="label">Growth Rate</div>
                        </div>
                        <div class="comparison-stat">
                            <div class="value">${location.projects}</div>
                            <div class="label">Projects</div>
                        </div>
                        <div class="comparison-stat">
                            <div class="value">${location.density}</div>
                            <div class="label">Density/km²</div>
                        </div>
                    </div>
                `;
                comparisonResults.appendChild(card);
            });
            
            comparisonPanel.style.display = 'block';
        });
        
        clearComparison.addEventListener('click', function() {
            selectedLocations.length = 0;
            updateComparisonList();
        });
        
        closeComparison.addEventListener('click', function() {
            comparisonPanel.style.display = 'none';
        });

        // Place details functionality
        const placeDetails = document.getElementById('placeDetails');
        const placeName = document.getElementById('placeName');
        const placeDescription = document.getElementById('placeDescription');
        const statPopulation = document.getElementById('statPopulation');
        const statGrowth = document.getElementById('statGrowth');
        const statInfra = document.getElementById('statInfra');
        const statDensity = document.getElementById('statDensity');
        const closeDetails = document.getElementById('closeDetails');
        const placeChartCtx = document.getElementById('placeChart').getContext('2d');
        let placeChart = null;
        
        function showLocationDetails(locationId) {
            const location = locations.find(loc => loc.id === locationId);
            if (!location) return;
            
            // Update details
            placeName.textContent = location.name;
            placeDescription.textContent = location.description;
            statPopulation.textContent = location.population.toLocaleString();
            statGrowth.textContent = `${location.growth}%`;
            statInfra.textContent = location.projects;
            statDensity.textContent = location.density;
            
            // Create or update chart
            if (placeChart) {
                placeChart.destroy();
            }
            
            placeChart = new Chart(placeChartCtx, {
                type: 'radar',
                data: {
                    labels: ['Population', 'Growth Rate', 'Infrastructure', 'Density', 'Development'],
                    datasets: [{
                        label: `${location.name} Metrics`,
                        data: [
                            location.population / 1500,
                            location.growth * 2,
                            location.projects * 3,
                            location.density / 100,
                            7 // Fixed development score
                        ],
                        backgroundColor: 'rgba(52, 152, 219, 0.2)',
                        borderColor: 'rgba(52, 152, 219, 1)',
                        pointBackgroundColor: 'rgba(52, 152, 219, 1)',
                        pointBorderColor: '#fff',
                        pointHoverBackgroundColor: '#fff',
                        pointHoverBorderColor: 'rgba(52, 152, 219, 1)'
                    }]
                },
                options: {
                    scales: {
                        r: {
                            angleLines: {
                                display: true
                            },
                            suggestedMin: 0,
                            suggestedMax: 20
                        }
                    }
                }
            });
            
            // Show details section
            placeDetails.style.display = 'block';
            
            // Scroll to the details section
            placeDetails.scrollIntoView({ behavior: 'smooth' });
        }
        
        closeDetails.addEventListener('click', function() {
            placeDetails.style.display = 'none';
        });

        // Time slider functionality
        const timeSlider = document.getElementById('timeSlider');
        const currentYear = document.getElementById('currentYear');
        const timeSlider2 = document.getElementById('timeSlider2');
        const currentYear2 = document.getElementById('currentYear2');
        const timeSlider3 = document.getElementById('timeSlider3');
        const currentYear3 = document.getElementById('currentYear3');
        
        timeSlider.addEventListener('input', function() {
            currentYear.textContent = this.value;
            // In a real app, you would update the chart data based on the year
        });
        
        timeSlider2.addEventListener('input', function() {
            currentYear2.textContent = this.value;
        });
        
        timeSlider3.addEventListener('input', function() {
            currentYear3.textContent = this.value;
        });

        // Feedback modal functionality
        const feedbackBtn = document.getElementById('feedbackBtn');
        const feedbackModal = document.getElementById('feedbackModal');
        const closeModal = document.querySelector('.close-modal');
        const feedbackForm = document.getElementById('feedbackForm');
        const feedbackType = document.getElementById('feedbackType');
        const correctionDetails = document.getElementById('correctionDetails');
        
        feedbackBtn.addEventListener('click', function() {
            feedbackModal.style.display = 'flex';
        });
        
        closeModal.addEventListener('click', function() {
            feedbackModal.style.display = 'none';
        });
        
        feedbackType.addEventListener('change', function() {
            correctionDetails.style.display = this.value === 'correction' ? 'block' : 'none';
        });
        
        feedbackForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your feedback!');
            feedbackModal.style.display = 'none';
        });

        // Close modals when clicking outside
        window.addEventListener('click', function(e) {
            if (e.target === feedbackModal) {
                feedbackModal.style.display = 'none';
            }
            if (e.target === document.getElementById('aboutModal')) {
                document.getElementById('aboutModal').style.display = 'none';
            }
        });

        // About modal functionality
        const aboutBtn = document.getElementById('aboutBtn');
        const aboutModal = document.getElementById('aboutModal');
        const closeAbout = document.querySelector('.close-about');
        
        aboutBtn.addEventListener('click', function() {
            aboutModal.style.display = 'flex';
        });
        
        closeAbout.addEventListener('click', function() {
            aboutModal.style.display = 'none';
        });
    
