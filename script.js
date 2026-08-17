const APP_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxi8SxXNoj9a-QiJ4togtB670v2-CRBkvcXbL4aeMCDgsozXL6Ztt5zXDRDeLG0vNSV/exec";

document.getElementById('resultForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const mobile = document.getElementById('mobile').value.trim();
    const rollNumber = document.getElementById('rollNumber').value.trim();
    
    const submitBtn = document.getElementById('submitBtn');
    const resultBox = document.getElementById('resultBox');
    
    // Set loading state
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    resultBox.classList.add('hidden');
    
    // Check locally in QUALIFIED_ROLL_NUMBERS Set
    const isQualified = typeof QUALIFIED_ROLL_NUMBERS !== 'undefined' && QUALIFIED_ROLL_NUMBERS.has(rollNumber);
    const statusText = isQualified ? "Qualified" : "Not Qualified";
    
    // Display result immediately to the student
    resultBox.classList.remove('hidden');
    resultBox.className = 'result-box';
    
    if (isQualified) {
        resultBox.classList.add('success');
        resultBox.innerHTML = `
            <h3>🎉 Congratulations!</h3>
            <p><b>${name}</b>, your Roll Number (<b>${rollNumber}</b>) is in the qualified list!</p>
        `;
    } else {
        resultBox.classList.add('error');
        resultBox.innerHTML = `
            <h3>Not Qualified</h3>
            <p>Sorry <b>${name}</b>, your Roll Number (<b>${rollNumber}</b>) was not found in the qualified list.</p>
        `;
    }
    
    // Send details to Google Apps Script to save in Google Sheet
    if (APP_SCRIPT_URL && APP_SCRIPT_URL !== "YOUR_GOOGLE_APPS_SCRIPT_DEPLOYMENT_URL_HERE") {
        try {
            const url = new URL(APP_SCRIPT_URL);
            url.searchParams.append('name', name);
            url.searchParams.append('mobile', mobile);
            url.searchParams.append('rollNumber', rollNumber);
            url.searchParams.append('status', statusText);
            
            // Send to Google Sheet in background
            fetch(url, { mode: 'no-cors' }).catch(err => console.error("Sheet recording error:", err));
        } catch (err) {
            console.error("Failed to log submission to Google Sheet:", err);
        }
    }

    submitBtn.classList.remove('loading');
    submitBtn.disabled = false;
});
