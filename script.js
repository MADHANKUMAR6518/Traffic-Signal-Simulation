document.addEventListener('DOMContentLoaded', function() {
    // Traffic light elements
    const lights = {
        north: {
            red: document.getElementById('north-red'),
            yellow: document.getElementById('north-yellow'),
            green: document.getElementById('north-green')
        },
        east: {
            red: document.getElementById('east-red'),
            yellow: document.getElementById('east-yellow'),
            green: document.getElementById('east-green')
        },
        south: {
            red: document.getElementById('south-red'),
            yellow: document.getElementById('south-yellow'),
            green: document.getElementById('south-green')
        },
        west: {
            red: document.getElementById('west-red'),
            yellow: document.getElementById('west-yellow'),
            green: document.getElementById('west-green')
        }
    };

    // Timer displays
    const timers = {
        north: document.getElementById('north-timer'),
        east: document.getElementById('east-timer'),
        south: document.getElementById('south-timer'),
        west: document.getElementById('west-timer')
    };

    // Vehicle elements
    const vehicles = {
        north: document.getElementById('north-car'),
        east: document.getElementById('east-car'),
        south: document.getElementById('south-car'),
        west: document.getElementById('west-car')
    };

    // Control inputs
    const controls = {
        greenTime: document.getElementById('green-time'),
        yellowTime: document.getElementById('yellow-time'),
        redTime: document.getElementById('red-time'),
        applyBtn: document.getElementById('apply-timing')
    };

    // Timing configuration
    let config = {
        green: 20,
        yellow: 5,
        red: 25
    };

    // System state
    let state = {
        currentPhase: 'north-south-green',
        timer: config.green,
        intervalId: null
    };

    // Initialize the system
    function init() {
        // Verify all elements exist
        if (!verifyElements()) {
            console.error('Some HTML elements are missing!');
            return;
        }

        // Set initial lights
        setLights('north-south-green');
        updateTimers();
        startTimer();

        // Add event listeners
        controls.applyBtn.addEventListener('click', applyTiming);
    }

    // Verify all required elements exist
    function verifyElements() {
        // Check lights
        for (const direction in lights) {
            for (const color in lights[direction]) {
                if (!lights[direction][color]) {
                    console.error(`Missing element: ${direction}-${color}`);
                    return false;
                }
            }
        }

        // Check timers
        for (const direction in timers) {
            if (!timers[direction]) {
                console.error(`Missing timer: ${direction}`);
                return false;
            }
        }

        // Check vehicles
        for (const direction in vehicles) {
            if (!vehicles[direction]) {
                console.error(`Missing vehicle: ${direction}`);
                return false;
            }
        }

        // Check controls
        for (const control in controls) {
            if (!controls[control]) {
                console.error(`Missing control: ${control}`);
                return false;
            }
        }

        return true;
    }

    // Set lights for a specific phase
    function setLights(phase) {
        // Reset all lights first
        for (const direction in lights) {
            for (const color in lights[direction]) {
                lights[direction][color].classList.remove('active');
            }
        }

        // Set lights based on phase
        switch(phase) {
            case 'north-south-green':
                lights.north.green.classList.add('active');
                lights.south.green.classList.add('active');
                lights.east.red.classList.add('active');
                lights.west.red.classList.add('active');
                break;

            case 'north-south-yellow':
                lights.north.yellow.classList.add('active');
                lights.south.yellow.classList.add('active');
                lights.east.red.classList.add('active');
                lights.west.red.classList.add('active');
                break;

            case 'east-west-green':
                lights.east.green.classList.add('active');
                lights.west.green.classList.add('active');
                lights.north.red.classList.add('active');
                lights.south.red.classList.add('active');
                break;

            case 'east-west-yellow':
                lights.east.yellow.classList.add('active');
                lights.west.yellow.classList.add('active');
                lights.north.red.classList.add('active');
                lights.south.red.classList.add('active');
                break;
        }
    }

    // Update all timers
    function updateTimers() {
        switch(state.currentPhase) {
            case 'north-south-green':
                timers.north.textContent = state.timer;
                timers.south.textContent = state.timer;
                timers.east.textContent = config.red - config.green + state.timer;
                timers.west.textContent = config.red - config.green + state.timer;
                break;

            case 'north-south-yellow':
                timers.north.textContent = state.timer;
                timers.south.textContent = state.timer;
                timers.east.textContent = config.red - config.green - config.yellow + state.timer;
                timers.west.textContent = config.red - config.green - config.yellow + state.timer;
                break;

            case 'east-west-green':
                timers.east.textContent = state.timer;
                timers.west.textContent = state.timer;
                timers.north.textContent = config.red - config.green + state.timer;
                timers.south.textContent = config.red - config.green + state.timer;
                break;

            case 'east-west-yellow':
                timers.east.textContent = state.timer;
                timers.west.textContent = state.timer;
                timers.north.textContent = config.red - config.green - config.yellow + state.timer;
                timers.south.textContent = config.red - config.green - config.yellow + state.timer;
                break;
        }
    }

    // Start the timer
    function startTimer() {
        if (state.intervalId) {
            clearInterval(state.intervalId);
        }
        state.intervalId = setInterval(changePhase, 1000);
    }

    // Change traffic light phase
    function changePhase() {
        state.timer--;
        updateTimers();

        if (state.timer <= 0) {
            switch(state.currentPhase) {
                case 'north-south-green':
                    state.currentPhase = 'north-south-yellow';
                    state.timer = config.yellow;
                    setLights(state.currentPhase);
                    break;

                case 'north-south-yellow':
                    state.currentPhase = 'east-west-green';
                    state.timer = config.green;
                    setLights(state.currentPhase);
                    moveCars('east-west');
                    break;

                case 'east-west-green':
                    state.currentPhase = 'east-west-yellow';
                    state.timer = config.yellow;
                    setLights(state.currentPhase);
                    break;

                case 'east-west-yellow':
                    state.currentPhase = 'north-south-green';
                    state.timer = config.green;
                    setLights(state.currentPhase);
                    moveCars('north-south');
                    break;
            }
        }
    }

    // Move cars in the specified direction
    function moveCars(direction) {
        // Reset all cars first
        resetCars();

        // After a short delay, move the cars
        setTimeout(() => {
            if (direction === 'north-south') {
                vehicles.north.classList.add('moving');
                vehicles.south.classList.add('moving');
            } else {
                vehicles.east.classList.add('moving');
                vehicles.west.classList.add('moving');
            }

            // Reset cars after animation
            setTimeout(resetCars, 3000);
        }, 500);
    }

    // Reset all cars to starting positions
    function resetCars() {
        for (const direction in vehicles) {
            vehicles[direction].classList.remove('moving');
        }
    }

    // Apply new timing settings
    function applyTiming() {
        const newGreen = parseInt(controls.greenTime.value);
        const newYellow = parseInt(controls.yellowTime.value);
        const newRed = parseInt(controls.redTime.value);

        // Validate inputs
        if (isNaN(newGreen) || isNaN(newYellow) || isNaN(newRed) ||
            newGreen < 5 || newYellow < 2 || newRed < 5) {
            alert('Please enter valid timing values (Green ≥5s, Yellow ≥2s, Red ≥5s)');
            return;
        }

        // Update configuration
        config.green = newGreen;
        config.yellow = newYellow;
        config.red = newRed;

        // Reset timer based on current phase
        if (state.currentPhase.includes('green')) {
            state.timer = config.green;
        } else if (state.currentPhase.includes('yellow')) {
            state.timer = config.yellow;
        }

        updateTimers();
    }

    // Initialize the application
    init();
});