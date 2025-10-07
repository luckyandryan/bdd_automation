# BDD Automation Test

Automated **UI and API testing** using **WebdriverIO** with **Cucumber BDD**.  
Supports **Appium-based Android testing** and **API testing with Axios**.

---

## 🤖 Tech Stack
```bash
Node.js 18+
WebdriverIO – UI automation framework
Appium – Mobile automation
Cucumber – BDD framework for human-readable tests
Axios – API requests
Chai – Assertion library
Reporters – Spec reporter for console output
```

---

## 🔧 Setup

1. 📥 **Clone the Repository**  
    ```bash
    git clone https://github.com/luckyandryan/bdd_automation.git
    ```

2. ➡️ **Move to the project directory**  
    ```bash
    cd bdd_automation
    ```

3. 📦 **Install Dependencies**  
    ```bash
    npm install
    ```
4. 📱 **Device Setup**
    Set Android capabilities (in `wdio.conf.js`):
    ```bash
    'appium:deviceName': 'Pixel 8',
    'appium:platformVersion': '10.0',
    ```
---

## 🚀 Run Tests

Run all **UI and API tests**:
```bash
npm test 
```

---

📁 Project Structure
```bash
bdd_automation/
├── apps/
│   └── mda-2.2.0-25.apk     
├── features/
│   ├── api/pet.feature      
│   └── ui/products.feature  
├── helpers/
│   └── apiClient.js         # Helper functions for API requests
├── step-definitions/
│   ├── api/pet.steps.js     
│   └── ui/products.steps.js 
├── package.json             # Project dependencies & scripts
├── wdio.conf.js             # WebdriverIO configuration
└── README.md
```