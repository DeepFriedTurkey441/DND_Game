/**
 * DND Game - Main JavaScript File
 * Handles all game logic, data loading, and UI updates
 */

// Global game data storage
let gameData = null;

/**
 * Load game data from JSON file
 * This function uses fetch() to load the game_data.json file
 */
async function loadGameData() {
    try {
        // Fetch the JSON file from the data directory
        const response = await fetch('../data/game_data.json');
        
        // Check if the request was successful
        if (!response.ok) {
            throw new Error(`Failed to load game data: ${response.status}`);
        }
        
        // Parse the JSON data
        gameData = await response.json();
        
        // Log success
        console.log('Game data loaded successfully:', gameData);
        
        return gameData;
    } catch (error) {
        // Handle any errors that occur during loading
        console.error('Error loading game data:', error);
        alert('Failed to load game data. Please refresh the page.');
        return null;
    }
}

/**
 * Display available races on the page
 * This function creates a simple text display of all available races
 */
function displayRaces() {
    // Check if game data is loaded
    if (!gameData || !gameData.races) {
        console.error('Game data not loaded or races not found');
        return;
    }
    
    // Get the app container
    const app = document.getElementById('app');
    if (!app) {
        console.error('App container not found');
        return;
    }
    
    // Create HTML for races display
    let racesHTML = '<h2>Available Races</h2><ul>';
    
    // Loop through each race and add it to the display
    gameData.races.forEach(race => {
        racesHTML += `<li><strong>${race.name}</strong>: ${race.description}</li>`;
    });
    
    racesHTML += '</ul>';
    
    // Add races display to the page
    app.innerHTML += racesHTML;
    
    // Log to console for debugging
    console.log('Races displayed:', gameData.races);
}

/**
 * Display available classes on the page
 * This function creates a simple text display of all available classes
 */
function displayClasses() {
    // Check if game data is loaded
    if (!gameData || !gameData.classes) {
        console.error('Game data not loaded or classes not found');
        return;
    }
    
    // Get the app container
    const app = document.getElementById('app');
    if (!app) {
        console.error('App container not found');
        return;
    }
    
    // Create HTML for classes display
    let classesHTML = '<h2>Available Classes</h2><ul>';
    
    // Loop through each class and add it to the display
    gameData.classes.forEach(characterClass => {
        classesHTML += `<li><strong>${characterClass.name}</strong>: ${characterClass.description}</li>`;
    });
    
    classesHTML += '</ul>';
    
    // Add classes display to the page
    app.innerHTML += classesHTML;
    
    // Log to console for debugging
    console.log('Classes displayed:', gameData.classes);
}

/**
 * Initialize the game when the page loads
 * This is the main entry point that coordinates loading and displaying data
 */
async function initializeGame() {
    console.log('DND Game - Initializing...');
    
    // Get the app container
    const app = document.getElementById('app');
    if (!app) {
        console.error('App container (#app) not found in HTML');
        return;
    }
    
    // Set initial loading message
    app.innerHTML = '<h1>DND Game</h1><p>Loading game data...</p>';
    
    // Load game data from JSON file
    const dataLoaded = await loadGameData();
    
    // Check if data loaded successfully
    if (!dataLoaded) {
        app.innerHTML = '<h1>DND Game</h1><p style="color: red;">Error: Failed to load game data.</p>';
        return;
    }
    
    // Clear the loading message
    app.innerHTML = '<h1>DND Game</h1>';
    
    // Display available races and classes
    displayRaces();
    displayClasses();
    
    // Log completion
    console.log('Game initialized successfully');
    console.log('Available races:', gameData.races.length);
    console.log('Available classes:', gameData.classes.length);
    console.log('Ability scores defined:', Object.keys(gameData.ability_scores).length);
    console.log('Vital stats defined:', Object.keys(gameData.vital_stats).length);
}

// Wait for the page to fully load before initializing
// This ensures all HTML elements are available
document.addEventListener('DOMContentLoaded', initializeGame);
