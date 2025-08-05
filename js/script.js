jQuery(function($) {
  // STEP 1: Create Observable State Manager
  const StateManager = {
    data: {
      count: 0,
      history: [],
      totalClicks: 0
    },

    observers: [], // List of functions to call when state changes

    // Subscribe a function to state changes
    subscribe: function(observerFunction) {
      console.log('New observer subscribed!');
      this.observers.push(observerFunction);
    },

    // Notify all observers about state changes
    notify: function() {
      console.log('Notifying', this.observers.length, 'observers...');
      this.observers.forEach((observer, index) => {
        console.log(`   Calling observer #${index + 1}`);
        observer(this.data); // Call each observer with current state
      });
    },

    // Update state and automatically notify observers
    setState: function(updates) {
      console.log('State changing:', updates);

      // Update the state
      Object.assign(this.data, updates);

      // Add to history
      this.data.history.push({
        action: updates.lastAction || 'unknown',
        count: this.data.count,
        timestamp: new Date().toLocaleTimeString()
      });

      // Increment total clicks
      this.data.totalClicks++;

      console.log('New state:', this.data);

      // THE MAGIC: Automatically notify all observers!
      this.notify();
    },

    // Helper methods for common state changes
    increment: function() {
      this.setState({
        count: this.data.count + 1,
        lastAction: 'increment'
      });
    },

    decrement: function() {
      this.setState({
        count: this.data.count - 1,
        lastAction: 'decrement'
      });
    },

    reset: function() {
      this.setState({
        count: 0,
        lastAction: 'reset'
      });
    },

    addTen: function() {
      this.setState({
        count: this.data.count + 10,
        lastAction: 'add 10'
      });
    }
  };

  // STEP 2: Create Different Observers

  // Observer 1: Updates the main counter display
  function displayObserver(state) {
    $('#counter-display').text(state.count);

    $('#display-log').text(
      `Display updated!\n` +
      `   Counter set to: ${state.count}\n` +
      `   Last action: ${state.lastAction || 'initial'}\n` +
      `   Time: ${new Date().toLocaleTimeString()}`
    );
  }

  // Observer 2: Logs everything to our fake console
  function consoleObserver(state) {
    $('#console-log').text(
      `Console Output:\n` +
      `   console.log("Counter is now: ${state.count}")\n` +
      `   console.log("Action: ${state.lastAction || 'initial'}")\n` +
      `   console.log("Total clicks: ${state.totalClicks}")\n` +
      `   console.log("History length: ${state.history.length}")`
    );
  }

  // Observer 3: Changes theme based on counter value
  function themeObserver(state) {
    const counter = $('#counter-display');

    // Remove all theme classes
    counter.removeClass('positive negative zero');

    if (state.count > 0) {
      counter.addClass('positive').css('color', '#28a745');
      $('#theme-log').text(
        `Theme changed!\n` +
        `   Applied: POSITIVE theme (green)\n` +
        `   Reason: count (${state.count}) > 0`
      );
    } else if (state.count < 0) {
      counter.addClass('negative').css('color', '#dc3545');
      $('#theme-log').text(
        `Theme changed!\n` +
        `   Applied: NEGATIVE theme (red)\n` +
        `   Reason: count (${state.count}) < 0`
      );
    } else {
      counter.addClass('zero').css('color', '#6c757d');
      $('#theme-log').text(
        `Theme changed!\n` +
        `   Applied: ZERO theme (gray)\n` +
        `   Reason: count equals 0`
      );
    }
  }

  // Observer 4: Tracks statistics
  function statsObserver(state) {
    const recentActions = state.history.slice(-3).map(h => h.action).join(', ');
    const maxValue = Math.max(...state.history.map(h => h.count));
    const minValue = Math.min(...state.history.map(h => h.count));

    $('#stats-log').text(
      `Statistics Updated:\n` +
      `   Total clicks: ${state.totalClicks}\n` +
      `   Current value: ${state.count}\n` +
      `   Max value reached: ${maxValue}\n` +
      `   Min value reached: ${minValue}\n` +
      `   Recent actions: ${recentActions || 'none'}\n` +
      `   History entries: ${state.history.length}`
    );
  }

  // STEP 3: Subscribe All Observers
  console.log('Setting up observers...');

  StateManager.subscribe(displayObserver);
  StateManager.subscribe(consoleObserver);
  StateManager.subscribe(themeObserver);
  StateManager.subscribe(statsObserver);

  console.log('All observers subscribed!');

  // STEP 4: Bind Button Events
  $('#increment-btn').on('click', function() {
    console.log('Increment button clicked');
    StateManager.increment(); // This will notify ALL observers automatically!
  });

  $('#decrement-btn').on('click', function() {
    console.log('Decrement button clicked');
    StateManager.decrement(); // This will notify ALL observers automatically!
  });

  $('#reset-btn').on('click', function() {
    console.log('Reset button clicked');
    StateManager.reset(); // This will notify ALL observers automatically!
  });

  $('#add-ten-btn').on('click', function() {
    console.log('Add 10 button clicked');
    StateManager.addTen(); // This will notify ALL observers automatically!
  });

  // STEP 5: Trigger Initial Render
  console.log('Triggering initial render...');
  StateManager.setState({
    lastAction: 'initial'
  });

  console.log('App ready! Try clicking the buttons!');
});