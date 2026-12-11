'use strict';

const hCaptcha = require('./hcaptcha.js');
const yirCommon = require('./year-in-review.js');

function getIOSV1(domain) {
    return {
        hCaptcha: hCaptcha.hCaptchaIOS,
        semanticSearchv3: {
            enabled: true,
            languages: ['ar', 'fr', 'ja'],
            listLength: 10,
            debounceMillis: 500,
            timeoutMillis: 5000,
            enrollmentPercentage: 0.2,
            generation: 1
        },
        visualEditorEnabled: true,
        discoverExperimentEnabled: true,
        discoverExperimentControlPercentage: 50,
        donationReminderExperimentEnabled: false,
        yirMinAppVersion: 6217
    };
}

function getAndroidV1(domain) {
    return {
        hCaptcha: hCaptcha.hCaptchaAndroid,
        semanticSearchv3: {
            enabled: true,
            languages: ['ar', 'fr', 'ja'],
            listLength: 10,
            debounceMillis: 500,
            timeoutMillis: 5000,
            enrollmentPercentage: 0.2,
            generation: 1
        },
        visualEditorEnabled: true,
        newArticlesWithinInterestEnabled: false,
        readAloudLeadSectionEnabled: false,
        notificationsExperimentEnabledv1: false,
        notificationsExperimentLanguagesv1: ['en'],
        notificationsExperimentEnabledv2: false,
        notificationsExperimentLanguagesv2: ['en'],
        donationReminderExperimentEnabled: false,
        yirMinAppVersion: 50621
    };
}

function getCommonV1(domain) {
    return {
        yir: [],
        yirv2: [],
        yirv3: yirCommon
    };
}

function getConfiguration(domain) {
    return {
        commonv1: getCommonV1(domain),
        androidv1: getAndroidV1(domain),
        iosv1: getIOSV1(domain)
    };
}

module.exports = {
    getConfiguration,
    testing: {
    }
};
