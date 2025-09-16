// Web Worker for non-blocking speed measurement
// This worker handles speed tests without blocking the main thread

self.onmessage = function(e) {
    const { type, data } = e.data;
    
    switch (type) {
        case 'SPEED_TEST':
            performSpeedTest(data).then(result => {
                self.postMessage({
                    type: 'SPEED_TEST_RESULT',
                    data: result
                });
            }).catch(error => {
                self.postMessage({
                    type: 'SPEED_TEST_ERROR',
                    data: { error: error.message }
                });
            });
            break;
            
        case 'PING_TEST':
            performPingTest(data).then(result => {
                self.postMessage({
                    type: 'PING_TEST_RESULT',
                    data: result
                });
            }).catch(error => {
                self.postMessage({
                    type: 'PING_TEST_ERROR',
                    data: { error: error.message }
                });
            });
            break;
    }
};

// Perform speed test in worker
async function performSpeedTest(config) {
    const { testSizes = [1024, 5120, 10240], timeout = 5000 } = config;
    const results = [];
    
    for (const size of testSizes) {
        try {
            const result = await performSingleSpeedTest(size, timeout);
            if (result) {
                results.push(result);
            }
        } catch (error) {
            console.warn(`Speed test failed for size ${size}:`, error);
        }
    }
    
    if (results.length === 0) {
        throw new Error('All speed tests failed');
    }
    
    // Calculate average speed
    const validResults = results.filter(r => r && r.speed > 0);
    const avgMbps = validResults.reduce((sum, r) => sum + r.mbps, 0) / validResults.length;
    
    let speedCategory = 'unknown';
    if (avgMbps >= 1.5) speedCategory = 'fast';
    else if (avgMbps >= 0.5) speedCategory = 'medium';
    else if (avgMbps > 0) speedCategory = 'slow';
    
    return {
        speedCategory,
        avgMbps,
        results: validResults,
        timestamp: Date.now()
    };
}

// Perform single speed test
async function performSingleSpeedTest(size, timeout) {
    const startTime = performance.now();
    const testData = '0'.repeat(size);
    const testUrl = `data:text/plain;base64,${btoa(testData)}`;
    
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);
    
    try {
        const response = await fetch(testUrl, {
            method: 'GET',
            cache: 'no-cache',
            signal: controller.signal,
            headers: {
                'Cache-Control': 'no-cache, no-store, must-revalidate',
                'Pragma': 'no-cache',
                'Expires': '0'
            }
        });
        
        clearTimeout(timeoutId);
        
        if (response.ok) {
            const endTime = performance.now();
            const duration = endTime - startTime;
            const speed = (size * 8) / (duration / 1000); // bits per second
            
            return {
                size,
                duration,
                speed,
                mbps: speed / (1024 * 1024)
            };
        }
    } catch (error) {
        clearTimeout(timeoutId);
        throw error;
    }
}

// Perform ping test for latency measurement
async function performPingTest(config) {
    const { testUrl = 'data:text/plain;base64,', timeout = 3000 } = config;
    const results = [];
    const testCount = 3;
    
    for (let i = 0; i < testCount; i++) {
        try {
            const startTime = performance.now();
            
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), timeout);
            
            await fetch(testUrl + btoa('ping'), {
                method: 'GET',
                cache: 'no-cache',
                signal: controller.signal
            });
            
            clearTimeout(timeoutId);
            
            const endTime = performance.now();
            const latency = endTime - startTime;
            
            results.push(latency);
        } catch (error) {
            console.warn(`Ping test ${i + 1} failed:`, error);
        }
    }
    
    if (results.length === 0) {
        throw new Error('All ping tests failed');
    }
    
    const avgLatency = results.reduce((sum, latency) => sum + latency, 0) / results.length;
    
    return {
        avgLatency,
        results,
        timestamp: Date.now()
    };
}
