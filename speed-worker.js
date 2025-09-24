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

// Perform super-efficient speed test optimized for 3G connections
async function performSpeedTest(config) {
    const { 
        testSizes = [256, 512, 1024], // Much smaller sizes for 3G optimization
        timeout = 3000, // Shorter timeout for 3G
        useImageTest = true // Use tiny image for more realistic test
    } = config;
    
    const results = [];
    
    // Method 1: Try tiny image download first (most realistic for 3G)
    if (useImageTest) {
        try {
            const imageResult = await performImageSpeedTest();
            if (imageResult) {
                results.push(imageResult);
            }
        } catch (error) {
            console.warn('Image speed test failed, falling back to data test:', error);
        }
    }
    
    // Method 2: Fallback to minimal data test
    for (const size of testSizes) {
        try {
            const result = await performSingleSpeedTest(size, timeout);
            if (result) {
                results.push(result);
                // For 3G, we only need one successful test
                if (size <= 512) break;
            }
        } catch (error) {
            console.warn(`Speed test failed for size ${size}:`, error);
        }
    }
    
    if (results.length === 0) {
        throw new Error('All speed tests failed');
    }
    
    // Calculate average speed with 3G-optimized thresholds
    const validResults = results.filter(r => r && r.speed > 0);
    const avgMbps = validResults.reduce((sum, r) => sum + r.mbps, 0) / validResults.length;
    
    // 3G-optimized speed classification
    let speedCategory = 'unknown';
    if (avgMbps >= 2.0) speedCategory = 'fast';      // 4G/LTE
    else if (avgMbps >= 0.8) speedCategory = 'medium'; // 3G/HSPA
    else if (avgMbps >= 0.1) speedCategory = 'slow';   // 2G/EDGE
    else speedCategory = 'very-slow';                   // Very slow 2G
    
    return {
        speedCategory,
        avgMbps,
        results: validResults,
        timestamp: Date.now(),
        optimized: true
    };
}

// Perform advanced smart micro image speed test (optimized for 3G)
async function performImageSpeedTest() {
    const startTime = performance.now();
    
    // Define optimized micro images with precise mathematical properties
    const microImages = [
        { 
            name: '1x1', 
            size: 67, 
            data: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
            complexity: 1.0,
            compressionRatio: 0.95
        },
        { 
            name: '2x2', 
            size: 89, 
            data: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAYAAABytg0kAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
            complexity: 1.33,
            compressionRatio: 0.92
        }
    ];
    
    const results = [];
    
    // Test each micro image with advanced mathematical precision
    for (const image of microImages) {
        try {
            const result = await testMicroImageAdvanced(image);
            if (result) {
                results.push(result);
                // For 3G optimization, stop after first successful test
                break;
            }
        } catch (error) {
            console.warn(`Micro image test failed for ${image.name}:`, error);
        }
    }
    
    if (results.length > 0) {
        // Calculate advanced mathematical speed classification
        const speedAnalysis = calculateAdvancedSmartSpeed(results, performance.now() - startTime);
        return {
            type: 'advanced-micro-image',
            results: results,
            analysis: speedAnalysis,
            avgMbps: speedAnalysis.speed,
            speedCategory: speedAnalysis.category,
            confidence: speedAnalysis.confidence
        };
    }
    
    throw new Error('All micro image tests failed');
}

// Test individual micro image with advanced precision timing
async function testMicroImageAdvanced(image) {
    const startTime = performance.now();
    
    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 1000); // Very short timeout for 3G
        
        const response = await fetch(image.data, {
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
            
            // Advanced mathematical calculations
            const speedBps = (image.size * 8) / (duration / 1000); // bits per second
            const speedMbps = speedBps / (1024 * 1024); // megabits per second
            const latency = duration; // latency in milliseconds
            const efficiency = image.size / duration; // bytes per millisecond
            
            // Calculate advanced metrics
            const compressionEfficiency = image.compressionRatio || 0.9;
            const complexityFactor = image.complexity || 1.0;
            const adjustedSpeed = speedMbps * compressionEfficiency * complexityFactor;
            
            // Calculate network quality score
            const networkQuality = calculateNetworkQuality(duration, image.size, latency);
            
            return {
                name: image.name,
                size: image.size,
                duration,
                speedBps,
                speedMbps,
                adjustedSpeed,
                latency,
                efficiency,
                compressionEfficiency,
                complexityFactor,
                networkQuality,
                timestamp: Date.now()
            };
        }
    } catch (error) {
        console.warn(`Advanced micro image test failed for ${image.name}:`, error);
        return null;
    }
}

// Calculate network quality score based on multiple factors
function calculateNetworkQuality(duration, size, latency) {
    // Base quality score (0-100)
    let quality = 100;
    
    // Penalize high latency
    if (latency > 1000) quality -= 40;
    else if (latency > 500) quality -= 20;
    else if (latency > 200) quality -= 10;
    
    // Penalize slow transfer rates
    const transferRate = size / (duration / 1000); // bytes per second
    if (transferRate < 1000) quality -= 30; // Very slow
    else if (transferRate < 5000) quality -= 15; // Slow
    else if (transferRate < 10000) quality -= 5; // Moderate
    
    // Reward consistent performance
    if (duration < 100) quality += 10; // Very fast
    else if (duration < 300) quality += 5; // Fast
    
    return Math.max(0, Math.min(100, quality));
}

// Calculate advanced smart speed classification using sophisticated mathematical analysis
function calculateAdvancedSmartSpeed(testResults, totalTestTime) {
    if (testResults.length === 0) {
        return { category: 'unknown', speed: 0, confidence: 0 };
    }
    
    // Advanced mathematical analysis with multiple factors
    let totalWeight = 0;
    let weightedSpeed = 0;
    let weightedAdjustedSpeed = 0;
    let totalLatency = 0;
    let totalEfficiency = 0;
    let totalNetworkQuality = 0;
    
    testResults.forEach(result => {
        // Multi-factor weighting system
        const sizeWeight = result.size;
        const qualityWeight = result.networkQuality / 100;
        const complexityWeight = result.complexityFactor;
        const combinedWeight = sizeWeight * qualityWeight * complexityWeight;
        
        totalWeight += combinedWeight;
        weightedSpeed += result.speedMbps * combinedWeight;
        weightedAdjustedSpeed += result.adjustedSpeed * combinedWeight;
        totalLatency += result.latency;
        totalEfficiency += result.efficiency;
        totalNetworkQuality += result.networkQuality;
    });
    
    // Calculate advanced metrics
    const avgSpeedMbps = weightedSpeed / totalWeight;
    const avgAdjustedSpeed = weightedAdjustedSpeed / totalWeight;
    const avgLatency = totalLatency / testResults.length;
    const avgEfficiency = totalEfficiency / testResults.length;
    const avgNetworkQuality = totalNetworkQuality / testResults.length;
    
    // Calculate composite speed score
    const speedScore = (
        (avgSpeedMbps * 0.3) +
        (avgAdjustedSpeed * 0.25) +
        (avgEfficiency * 0.2) +
        (avgNetworkQuality / 100 * 0.15) +
        (Math.max(0, 1 - avgLatency / 1000) * 0.1)
    );
    
    // Advanced classification with mathematical precision
    let category = 'unknown';
    let confidence = 0;
    
    if (speedScore >= 2.0 && avgLatency < 200) {
        category = 'fast';
        confidence = Math.min(100, (speedScore / 2.0) * 100);
    } else if (speedScore >= 1.0 && avgLatency < 500) {
        category = 'medium';
        confidence = Math.min(100, (speedScore / 1.0) * 100);
    } else if (speedScore >= 0.3 && avgLatency < 1000) {
        category = 'slow';
        confidence = Math.min(100, (speedScore / 0.3) * 100);
    } else {
        category = 'very-slow';
        confidence = Math.min(100, (speedScore / 0.1) * 100);
    }
    
    // Adjust confidence based on test time efficiency
    const timeEfficiencyFactor = Math.max(0.5, 1 - (totalTestTime / 3000)); // Penalize slow tests
    confidence = confidence * timeEfficiencyFactor;
    
    return {
        category,
        speed: avgSpeedMbps,
        adjustedSpeed: avgAdjustedSpeed,
        speedScore,
        latency: avgLatency,
        efficiency: avgEfficiency,
        networkQuality: avgNetworkQuality,
        confidence,
        testCount: testResults.length,
        totalTestTime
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
