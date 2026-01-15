module.exports = {
    // Test environment
    testEnvironment: 'jsdom',
    
    // Test file patterns
    testMatch: [
        '**/tests/**/*.test.js',
        '**/day3-testing/**/*.test.js'
    ],
    
    // Coverage configuration
    collectCoverage: true,
    coverageDirectory: 'coverage',
    coverageReporters: ['text', 'lcov', 'html'],
    
    // Files to collect coverage from
    collectCoverageFrom: [
        'day1-basic-structure/**/*.js',
        'day2-requirements-design/**/*.js',
        '!**/*.test.js',
        '!**/node_modules/**'
    ],
    
    // Coverage thresholds
    coverageThreshold: {
        global: {
            branches: 70,
            functions: 80,
            lines: 80,
            statements: 80
        }
    },
    
    // Setup files
    setupFilesAfterEnv: ['<rootDir>/tests/setup.js'],
    
    // Verbose output for learning
    verbose: true,
    
    // Clear mocks between tests
    clearMocks: true
};