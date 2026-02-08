document.addEventListener('DOMContentLoaded', () => {
    // --- Dashboard Logic ---
    const runBtn = document.getElementById('runInferenceBtn');
    const tableBody = document.getElementById('historyTableBody');
    const displaySpecies = document.getElementById('displaySpecies');
    
    // Probabilities
    const probSetosa = document.getElementById('prob-setosa');
    const probVersicolor = document.getElementById('prob-versicolor');
    const probVirginica = document.getElementById('prob-virginica');
    
    // State
    const inputs = {
        sepal_length: document.getElementById('sepal_length'),
        sepal_width: document.getElementById('sepal_width'),
        petal_length: document.getElementById('petal_length'),
        petal_width: document.getElementById('petal_width')
    };

    // Stepper Button Logic
    document.querySelectorAll('.step-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.dataset.target;
            const input = document.getElementById(targetId);
            let val = parseFloat(input.value);
            
            if (btn.classList.contains('minus')) {
                val = Math.max(0, val - 0.1);
            } else {
                val = val + 0.1;
            }
            
            input.value = val.toFixed(1);
        });
    });

    // Run Inference
    runBtn.addEventListener('click', async () => {
        const originalText = runBtn.innerHTML;
        runBtn.innerHTML = 'Processing...';
        runBtn.disabled = true;

        const data = {
            sepal_length: parseFloat(inputs.sepal_length.value),
            sepal_width: parseFloat(inputs.sepal_width.value),
            petal_length: parseFloat(inputs.petal_length.value),
            petal_width: parseFloat(inputs.petal_width.value)
        };

        try {
            // Simulate network delay for effect (can remove in production)
            await new Promise(r => setTimeout(r, 600));

            const response = await fetch('/predict', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            if (!response.ok) throw new Error('API Error');

            const result = await response.json();
            updateDashboardResult(result.species, data);
            addToHistory(data, result.species);

        } catch (error) {
            console.error(error);
            alert('Prediction failed. Backend might be offline.');
        } finally {
            runBtn.innerHTML = originalText;
            runBtn.disabled = false;
        }
    });

    // Update Result Card UI
    function updateDashboardResult(species, data) {
        // Format species string
        const formatted = species.replace('Iris-', '').replace('-', ' ');
        const cap = formatted.charAt(0).toUpperCase() + formatted.slice(1);
        
        displaySpecies.textContent = cap;
        
        // Mock Probabilities based on species (Since API only returns string)
        // In a real app, API should return probabilities.
        let probs = { setosa: 1, versicolor: 1, virginica: 1 };
        
        if (formatted.includes('setosa')) {
            probs = { setosa: 98.5, versicolor: 1.2, virginica: 0.3 };
        } else if (formatted.includes('versicolor')) {
            probs = { setosa: 2.1, versicolor: 94.5, virginica: 3.4 };
        } else {
            probs = { setosa: 0.5, versicolor: 4.5, virginica: 95.0 };
        }

        probSetosa.textContent = probs.setosa + '%';
        probVersicolor.textContent = probs.versicolor + '%';
        probVirginica.textContent = probs.virginica + '%';

        // Update bars
        probSetosa.parentElement.nextElementSibling.firstElementChild.style.width = probs.setosa + '%';
        probVersicolor.parentElement.nextElementSibling.firstElementChild.style.width = probs.versicolor + '%';
        probVirginica.parentElement.nextElementSibling.firstElementChild.style.width = probs.virginica + '%';

        // Highlight active row
        document.querySelectorAll('.prob-row').forEach(row => row.classList.remove('active'));
        if (formatted.includes('setosa')) document.querySelector('.prob-row:nth-child(1)').classList.add('active');
        if (formatted.includes('versicolor')) document.querySelector('.prob-row:nth-child(2)').classList.add('active');
        if (formatted.includes('virginica')) document.querySelector('.prob-row:nth-child(3)').classList.add('active');
    }

    // Add to History Table
    function addToHistory(inputs, prediction) {
        const row = document.createElement('tr');
        const date = new Date().toISOString().slice(0, 19).replace('T', ' ');
        const inputStr = `[${inputs.sepal_length}, ${inputs.sepal_width}, ${inputs.petal_length}, ${inputs.petal_width}]`;
        const predStr = prediction.replace('Iris-', '');
        const capPred = predStr.charAt(0).toUpperCase() + predStr.slice(1);

        row.innerHTML = `
            <td>${date}</td>
            <td>${inputStr}</td>
            <td style="font-weight:600">${capPred}</td>
            <td>98.5%</td>
            <td><span class="status-badge">Success</span></td>
        `;
        
        // Add to top
        tableBody.insertBefore(row, tableBody.firstChild);
    }

    // Initialize with dummy history
    addToHistory({sepal_length: 5.1, sepal_width: 3.5, petal_length: 1.4, petal_width: 0.2}, 'Iris-setosa');

    // --- Legacy Popup Logic ---
    const modal = document.getElementById('legacyModal');
    const openBtn = document.getElementById('openPopupBtn');
    const closeBtn = document.getElementById('closeModalBtn');
    const popupForm = document.getElementById('popupForm');
    const popupResult = document.getElementById('popupResult');

    openBtn.addEventListener('click', () => {
        modal.classList.remove('hidden');
    });

    closeBtn.addEventListener('click', () => {
        modal.classList.add('hidden');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.add('hidden');
    });

    popupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = popupForm.querySelector('button');
        btn.textContent = '...';
        
        const data = {
            sepal_length: parseFloat(document.getElementById('pop_sl').value),
            sepal_width: parseFloat(document.getElementById('pop_sw').value),
            petal_length: parseFloat(document.getElementById('pop_pl').value),
            petal_width: parseFloat(document.getElementById('pop_pw').value)
        };

        try {
            const res = await fetch('/predict', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify(data)
            });
            const json = await res.json();
            popupResult.textContent = 'Result: ' + json.species;
            popupResult.classList.remove('hidden');
        } catch(e) {
            popupResult.textContent = 'Error';
            popupResult.classList.remove('hidden');
        } finally {
            btn.textContent = 'Predict';
        }
    });
});