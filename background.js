chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.command === "startTimer") {
    const minutes = request.minutes;
    // Get the current active tab
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs.length > 0) {
        const tabId = tabs[0].id;
        const alarmName = `closeTab_${tabId}`;
        const delayInMinutes = minutes;
        
        // Create an alarm to fire after the specified delay
        chrome.alarms.create(alarmName, { delayInMinutes: delayInMinutes });
        
        // Store the tab ID in storage so we know which tab to close later
        chrome.storage.local.set({ [alarmName]: tabId });
        console.log(`Timer set for tab ${tabId} in ${minutes} minutes.`);
      }
    });
  }
});

// Listen for the alarm to fire
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name.startsWith("closeTab_")) {
    chrome.storage.local.get([alarm.name], (result) => {
      const tabId = result[alarm.name];
      if (tabId) {
        // Close the tab
        chrome.tabs.remove(tabId, () => {
          if (chrome.runtime.lastError) {
            console.error(chrome.runtime.lastError.message);
          } else {
            console.log(`Tab ${tabId} closed.`);
          }
        });
        // Remove the stored tab ID after closing
        chrome.storage.local.remove(alarm.name);
      }
    });
  }
});
