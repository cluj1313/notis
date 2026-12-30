const {defineConfig}=require('@playwright/test');
module.exports=defineConfig({testDir:'./tests',use:{viewport:{width:390,height:844},serviceWorkers:'block'},webServer:{command:'python3 -m http.server 8080',url:'http://localhost:8080',reuseExistingServer:true}});
