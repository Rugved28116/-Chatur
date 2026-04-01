import axios from 'axios';
import FormData from 'form-data';
import fs from 'fs';
import path from 'path';

const API_URL = 'http://localhost:3000/api';

async function test() {
    try {
        console.log("1. Creating dummy CSV...");
        const csvContent = `Date,Amount,Vendor,Type,Category
2023-10-01,1000,Client A,income,Consulting
2023-10-02,50,Amazon,expense,Office Supplies
2023-10-02,50,Amazon,expense,Office Supplies
2023-10-15,500,Google Ads,expense,Marketing
2023-11-01,2000,Client B,income,Consulting
2023-11-15,3000,Google Ads,expense,Marketing`; // Spike in marketing

        const filePath = path.join(process.cwd(), 'test-data.csv');
        fs.writeFileSync(filePath, csvContent);

        console.log("2. Uploading CSV to /api/upload...");
        const form = new FormData();
        form.append('file', fs.createReadStream(filePath));
        const uploadRes = await axios.post(`${API_URL}/upload`, form, {
            headers: form.getHeaders(),
        });
        console.log("Upload Success:", uploadRes.data);

        console.log("3. Fetching Analysis from /api/analyze...");
        const analyzeRes = await axios.get(`${API_URL}/analyze`);
        console.log("Analyze Success. Data:");
        console.log(JSON.stringify(analyzeRes.data, null, 2));

        let analysis = analyzeRes.data;
        if (analysis && analysis.cashFlowRisk) {
            console.log("4. Fetching Insights from /api/insights...");
            const summary = { ...analysis };
            const insightsRes = await axios.post(`${API_URL}/insights`, summary);
            console.log("Insights Success:");
            console.log(insightsRes.data.insight);
        }

    } catch (e) {
        console.error("Test failed!");
        if (e.response) {
            console.error(e.response.status, e.response.data);
        } else {
            console.error(e.message);
        }
    }
}

test();
