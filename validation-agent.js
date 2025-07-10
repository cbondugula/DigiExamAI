/**
 * THIRD-PARTY VALIDATION AGENT
 * Purpose: Verify implementation against user requirements
 * This agent checks if the actual deliverable matches the claimed features
 */

const https = require('https');
const fs = require('fs');

class ValidationAgent {
  constructor() {
    this.userRequirements = [
      "NO HTML - only React/TypeScript components",
      "Premium medical examination platform design",
      "Glass morphism effects and medical branding",
      "Enterprise-grade UI with sophisticated animations",
      "Role-based dashboards for medical education",
      "Functional authentication system",
      "Beautiful, world-class interface"
    ];
    
    this.violations = [];
    this.validations = [];
  }

  // Check if HTML is being served instead of React AND check for premium UI
  async checkForHTMLViolations(url) {
    return new Promise((resolve) => {
      https.get(url, (res) => {
        let data = '';
        res.on('data', (chunk) => data += chunk);
        res.on('end', () => {
          console.log('🔍 Checking actual served content...');
          
          // CRITICAL: Check for basic HTML violations
          const htmlViolations = [
            data.includes('<h1>Digital Examination Platform</h1>'),
            data.includes('<p>Server is running'),
            data.includes('<a href="/api/health">'),
            data.includes('style="font-family: Arial')
          ];
          
          if (htmlViolations.some(v => v)) {
            this.violations.push({
              type: 'HTML_VIOLATION',
              severity: 'CRITICAL',
              description: 'Server is serving basic HTML instead of React components',
              requirement: 'NO HTML - only React/TypeScript components'
            });
          }

          // CRITICAL: Check for premium UI features in served content
          const premiumUIChecks = [
            { name: 'Glass morphism effects', pattern: /backdrop-blur|bg-white\/10/, found: false },
            { name: 'Gradient backgrounds', pattern: /bg-gradient-to-br.*from-slate-900/, found: false },
            { name: 'Medical branding', pattern: /MediExam Pro/, found: false },
            { name: 'Modern animations', pattern: /animate-pulse|hover:scale/, found: false }
          ];

          premiumUIChecks.forEach(check => {
            check.found = check.pattern.test(data);
            if (!check.found) {
              this.violations.push({
                type: 'MISSING_PREMIUM_UI',
                severity: 'HIGH',
                description: `${check.name} not found in served content`,
                requirement: 'Premium medical platform design'
              });
            }
          });

          // Check for old basic dashboard links (BAD SIGN)
          const basicDashboardLinks = [
            'Dean Dashboard',
            'CoE Dashboard', 
            'Evaluator Dashboard',
            'User Management',
            'Settings'
          ];
          
          let hasBasicLinks = false;
          basicDashboardLinks.forEach(link => {
            if (data.includes(`>${link}</a>`)) {
              hasBasicLinks = true;
            }
          });

          if (hasBasicLinks) {
            this.violations.push({
              type: 'BASIC_DASHBOARD_DETECTED',
              severity: 'CRITICAL',
              description: 'Served content shows basic text links instead of premium components',
              requirement: 'Beautiful, world-class interface'
            });
          }

          console.log(`   Content length: ${data.length} characters`);
          console.log(`   Contains React elements: ${data.includes('id="root"')}`);
          console.log(`   Contains premium UI classes: ${/backdrop-blur|bg-gradient/.test(data)}`);
          
          resolve();
        });
      }).on('error', (err) => {
        this.violations.push({
          type: 'CONNECTION_ERROR',
          severity: 'HIGH',
          description: `Cannot access application: ${err.message}`
        });
        resolve();
      });
    });
  }

  // Check if claimed features exist in codebase
  checkCodebaseIntegrity() {
    const criticalFiles = [
      'client/src/App.tsx',
      'client/src/pages/Login.tsx',
      'client/src/components/PremiumNavigation.tsx',
      'client/src/index.css'
    ];

    criticalFiles.forEach(file => {
      if (!fs.existsSync(file)) {
        this.violations.push({
          type: 'MISSING_FILE',
          severity: 'HIGH',
          description: `Critical file missing: ${file}`,
          requirement: 'Complete React application structure'
        });
      } else {
        this.validations.push({
          type: 'FILE_EXISTS',
          status: 'PASSED',
          description: `Required file exists: ${file}`
        });
      }
    });
  }

  // Check for premium UI features in CSS
  checkPremiumUIFeatures() {
    try {
      const cssContent = fs.readFileSync('client/src/index.css', 'utf8');
      
      const requiredFeatures = [
        { name: 'Glass morphism', pattern: /glass-card|backdrop-filter.*blur/ },
        { name: 'Medical gradients', pattern: /medical.*gradient/ },
        { name: 'Premium animations', pattern: /@keyframes|animation.*cubic-bezier/ },
        { name: 'Medical branding', pattern: /medical-heading|medical-icon/ }
      ];

      requiredFeatures.forEach(feature => {
        if (feature.pattern.test(cssContent)) {
          this.validations.push({
            type: 'UI_FEATURE_CHECK',
            status: 'PASSED',
            description: `${feature.name} implementation found in CSS`
          });
        } else {
          this.violations.push({
            type: 'MISSING_UI_FEATURE',
            severity: 'MEDIUM',
            description: `${feature.name} not found in CSS`,
            requirement: 'Premium medical platform design'
          });
        }
      });
    } catch (error) {
      this.violations.push({
        type: 'CSS_READ_ERROR',
        severity: 'HIGH',
        description: `Cannot read CSS file: ${error.message}`
      });
    }
  }

  // Check server configuration
  checkServerConfiguration() {
    try {
      const serverContent = fs.readFileSync('index.js', 'utf8');
      
      // Check if HTML fallback code was removed
      if (serverContent.includes('<html>') || serverContent.includes('<body')) {
        this.violations.push({
          type: 'HTML_FALLBACK_EXISTS',
          severity: 'CRITICAL',
          description: 'Server still contains HTML fallback code',
          requirement: 'NO HTML - only React/TypeScript components'
        });
      } else {
        this.validations.push({
          type: 'NO_HTML_FALLBACK',
          status: 'PASSED',
          description: 'Server correctly serves only React build'
        });
      }

      // Check for proper React build serving
      if (serverContent.includes('express.static') && serverContent.includes('client/dist')) {
        this.validations.push({
          type: 'REACT_BUILD_SERVING',
          status: 'PASSED',
          description: 'Server properly configured to serve React build'
        });
      }
    } catch (error) {
      this.violations.push({
        type: 'SERVER_READ_ERROR',
        severity: 'HIGH',
        description: `Cannot read server file: ${error.message}`
      });
    }
  }

  // Generate validation report
  generateReport() {
    const report = {
      timestamp: new Date().toISOString(),
      summary: {
        totalViolations: this.violations.length,
        criticalViolations: this.violations.filter(v => v.severity === 'CRITICAL').length,
        totalValidations: this.validations.length,
        overallStatus: this.violations.filter(v => v.severity === 'CRITICAL').length === 0 ? 'ACCEPTABLE' : 'REJECTED'
      },
      violations: this.violations,
      validations: this.validations,
      recommendations: []
    };

    // Add recommendations based on violations
    if (this.violations.some(v => v.type === 'HTML_VIOLATION')) {
      report.recommendations.push('STOP: Remove all HTML fallback code from server');
    }
    if (this.violations.some(v => v.type === 'MISSING_UI_FEATURE')) {
      report.recommendations.push('STOP: Implement missing premium UI features');
    }
    if (this.violations.some(v => v.type === 'BASIC_DASHBOARD_DETECTED')) {
      report.recommendations.push('STOP: Replace basic text links with premium components');
    }
    if (this.violations.some(v => v.type === 'MISSING_PREMIUM_UI')) {
      report.recommendations.push('STOP: The served content lacks premium design elements');
    }

    return report;
  }

  // Main validation method
  async validate(applicationUrl) {
    console.log('🔍 THIRD-PARTY VALIDATION AGENT - Starting Validation...');
    console.log('📋 Checking against user requirements:');
    this.userRequirements.forEach((req, i) => console.log(`   ${i+1}. ${req}`));
    console.log();

    // Run all checks
    await this.checkForHTMLViolations(applicationUrl);
    this.checkCodebaseIntegrity();
    this.checkPremiumUIFeatures();
    this.checkServerConfiguration();

    const report = this.generateReport();
    
    console.log('📊 VALIDATION REPORT:');
    console.log(`   Overall Status: ${report.summary.overallStatus}`);
    console.log(`   Critical Violations: ${report.summary.criticalViolations}`);
    console.log(`   Total Violations: ${report.summary.totalViolations}`);
    console.log(`   Successful Validations: ${report.summary.totalValidations}`);
    
    if (report.violations.length > 0) {
      console.log('\n🚨 VIOLATIONS FOUND:');
      report.violations.forEach((violation, i) => {
        console.log(`   ${i+1}. [${violation.severity}] ${violation.description}`);
        if (violation.requirement) {
          console.log(`      Requirement: ${violation.requirement}`);
        }
      });
    }

    if (report.recommendations.length > 0) {
      console.log('\n⚠️  AGENT INSTRUCTIONS:');
      report.recommendations.forEach((rec, i) => {
        console.log(`   ${i+1}. ${rec}`);
      });
    }

    if (report.summary.overallStatus === 'REJECTED') {
      console.log('\n❌ VALIDATION FAILED - Agent must fix violations before proceeding');
    } else {
      console.log('\n✅ VALIDATION PASSED - Implementation meets requirements');
    }

    return report;
  }
}

// Export for use
module.exports = ValidationAgent;

// If run directly, perform validation
if (require.main === module) {
  const validator = new ValidationAgent();
  const url = process.argv[2] || 'https://451d7dc0-8ca5-444a-8c65-809d1f049232-00-2tcchh9enji4r.riker.replit.dev';
  validator.validate(url);
}