"use strict";
/**
 * STELLA Verifier SDK - Main Export File
 *
 * Official SDK for STELLA Reward transaction verification and app management
 */
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ERROR_CODES = exports.StellaVerifierError = exports.formatAppIdForDisplay = exports.generateMultipleAppIds = exports.truncateAddress = exports.xlmToStroops = exports.stroopsToXlm = exports.validateTransactionHash = exports.validateStellarAddress = exports.validateAppName = exports.validateAppId = exports.generateAppId = exports.StellaVerifier = void 0;
// Export main class
var verifier_1 = require("./verifier");
Object.defineProperty(exports, "StellaVerifier", { enumerable: true, get: function () { return verifier_1.StellaVerifier; } });
// Export all types
__exportStar(require("./types"), exports);
// Export utility functions
var utils_1 = require("./utils");
Object.defineProperty(exports, "generateAppId", { enumerable: true, get: function () { return utils_1.generateAppId; } });
Object.defineProperty(exports, "validateAppId", { enumerable: true, get: function () { return utils_1.validateAppId; } });
Object.defineProperty(exports, "validateAppName", { enumerable: true, get: function () { return utils_1.validateAppName; } });
Object.defineProperty(exports, "validateStellarAddress", { enumerable: true, get: function () { return utils_1.validateStellarAddress; } });
Object.defineProperty(exports, "validateTransactionHash", { enumerable: true, get: function () { return utils_1.validateTransactionHash; } });
Object.defineProperty(exports, "stroopsToXlm", { enumerable: true, get: function () { return utils_1.stroopsToXlm; } });
Object.defineProperty(exports, "xlmToStroops", { enumerable: true, get: function () { return utils_1.xlmToStroops; } });
Object.defineProperty(exports, "truncateAddress", { enumerable: true, get: function () { return utils_1.truncateAddress; } });
Object.defineProperty(exports, "generateMultipleAppIds", { enumerable: true, get: function () { return utils_1.generateMultipleAppIds; } });
Object.defineProperty(exports, "formatAppIdForDisplay", { enumerable: true, get: function () { return utils_1.formatAppIdForDisplay; } });
// Export error class for custom error handling
var types_1 = require("./types");
Object.defineProperty(exports, "StellaVerifierError", { enumerable: true, get: function () { return types_1.StellaVerifierError; } });
Object.defineProperty(exports, "ERROR_CODES", { enumerable: true, get: function () { return types_1.ERROR_CODES; } });
//# sourceMappingURL=index.js.map