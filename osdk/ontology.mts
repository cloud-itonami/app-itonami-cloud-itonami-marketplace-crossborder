import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-marketplace-crossborder under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objLandedCostEstimate = defineObject({
  apiName: "LandedCostEstimate",
  displayName: "Landed Cost Estimate",
  pluralDisplayName: "Landed Cost Estimates",
  description: "A computed estimate of what an item really costs to land across a border, including duty, freight, and handling.",
  primaryKeyPropertyApiName: "estimateId",
  titlePropertyApiName: "estimateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    estimateId: str(),
    totalLandedCost: dbl(),
    dutyAmount: dbl(),
    freightAmount: dbl(),
    handlingAmount: dbl(),
    currencyCode: str(),
    rateRowId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTariffRateRow = defineObject({
  apiName: "TariffRateRow",
  displayName: "Tariff Rate Row",
  pluralDisplayName: "Tariff Rate Rows",
  description: "An operator-input tariff rate row; every rate must carry a source and an as-of date or it is refused.",
  primaryKeyPropertyApiName: "rateRowId",
  titlePropertyApiName: "rateRowId",
  implementsInterfaces: interfaceMapping,
  properties: {
    rateRowId: str(),
    hsCode: str(),
    jurisdictionCode: str(),
    ratePercent: dbl(),
    rateSource: str(),
    rateAsOf: ts(),
    treatyCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHsProposal = defineObject({
  apiName: "HsProposal",
  displayName: "HS Classification Proposal",
  pluralDisplayName: "HS Classification Proposals",
  description: "A proposed Harmonized System classification for a product; classification is a candidate until a human accepts it.",
  primaryKeyPropertyApiName: "proposalId",
  titlePropertyApiName: "proposalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    proposalId: str(),
    proposedHsCode: str(),
    confidenceScore: dbl(),
    rationale: str(),
    isAccepted: bool(),
    acceptedBy: str(),
    submittedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDisputeRecord = defineObject({
  apiName: "DisputeRecord",
  displayName: "Dispute Record",
  pluralDisplayName: "Dispute Records",
  description: "An intake-only record of a buyer dispute; no automated party decides a dispute.",
  primaryKeyPropertyApiName: "disputeId",
  titlePropertyApiName: "disputeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    disputeId: str(),
    disputeType: str(),
    disputeDescription: str(),
    disputedAmount: dbl(),
    currencyCode: str(),
    status: str(),
    openedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBorderOperation = defineObject({
  apiName: "BorderOperation",
  displayName: "Border Operation",
  pluralDisplayName: "Border Operations",
  description: "A cross-border operation tracking the movement of goods through a border checkpoint.",
  primaryKeyPropertyApiName: "operationId",
  titlePropertyApiName: "operationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operationId: str(),
    originJurisdiction: str(),
    destinationJurisdiction: str(),
    currentPhase: str(),
    estimatedArrival: ts(),
    actualArrival: ts(),
    isCleared: bool(),
    estimateId: str(),
    proposalId: str(),
    disputeId: str(),
    credentialId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSellerCredential = defineObject({
  apiName: "SellerCredential",
  displayName: "Seller Credential",
  pluralDisplayName: "Seller Credentials",
  description: "A credential that admitted a seller to the marketplace; orders are joined against the credential that admitted their seller.",
  primaryKeyPropertyApiName: "credentialId",
  titlePropertyApiName: "credentialId",
  implementsInterfaces: interfaceMapping,
  properties: {
    credentialId: str(),
    sellerName: str(),
    jurisdictionCode: str(),
    isVerified: bool(),
    issuedAt: ts(),
    expiresAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEstimateForOperation = defineLink({
  apiName: "estimateForOperation",
  one: {
    object: objLandedCostEstimate,
    metadata: {
      apiName: "estimates",
      displayName: "estimates",
      pluralDisplayName: "estimates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBorderOperation,
    metadata: {
      apiName: "operation",
      displayName: "operation",
      pluralDisplayName: "operation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "estimateId",
});

export const linkRateRowSupportsEstimate = defineLink({
  apiName: "rateRowSupportsEstimate",
  one: {
    object: objTariffRateRow,
    metadata: {
      apiName: "supportingRateRows",
      displayName: "supportingRateRows",
      pluralDisplayName: "supportingRateRows",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLandedCostEstimate,
    metadata: {
      apiName: "estimate",
      displayName: "estimate",
      pluralDisplayName: "estimate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "rateRowId",
});

export const linkProposalForOperation = defineLink({
  apiName: "proposalForOperation",
  one: {
    object: objHsProposal,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBorderOperation,
    metadata: {
      apiName: "operationRef3",
      displayName: "operationRef3",
      pluralDisplayName: "operationRef3",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const linkDisputeForOperation = defineLink({
  apiName: "disputeForOperation",
  one: {
    object: objDisputeRecord,
    metadata: {
      apiName: "disputes",
      displayName: "disputes",
      pluralDisplayName: "disputes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBorderOperation,
    metadata: {
      apiName: "operationRef4",
      displayName: "operationRef4",
      pluralDisplayName: "operationRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "disputeId",
});

export const linkCredentialAdmittedOperation = defineLink({
  apiName: "credentialAdmittedOperation",
  one: {
    object: objSellerCredential,
    metadata: {
      apiName: "credentials",
      displayName: "credentials",
      pluralDisplayName: "credentials",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBorderOperation,
    metadata: {
      apiName: "operationRef5",
      displayName: "operationRef5",
      pluralDisplayName: "operationRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "credentialId",
});

export const actionComputeLandedCost = defineCreateObjectAction({
  objectType: objLandedCostEstimate,
  apiName: "compute-landed-cost",
  displayName: "Compute Landed Cost",
  description: "Computes a landed cost estimate for a border operation using attributed tariff rate rows.",
  status: "active",
  parameterConfiguration: {
    estimateId: reqStr(),
    totalLandedCost: reqDbl(),
    dutyAmount: reqDbl(),
    freightAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitHsProposal = defineCreateObjectAction({
  objectType: objHsProposal,
  apiName: "submit-hs-proposal",
  displayName: "Submit HS Proposal",
  description: "Submits a proposed Harmonized System classification for review by a human operator.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    proposedHsCode: reqStr(),
    confidenceScore: reqDbl(),
    rationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenDispute = defineCreateObjectAction({
  objectType: objDisputeRecord,
  apiName: "open-dispute",
  displayName: "Open Dispute",
  description: "Opens a new dispute record for intake; no automated party decides the dispute.",
  status: "active",
  parameterConfiguration: {
    disputeId: reqStr(),
    disputeType: reqStr(),
    disputeDescription: reqStr(),
    disputedAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyTariffRate = defineCreateObjectAction({
  objectType: objTariffRateRow,
  apiName: "verify-tariff-rate",
  displayName: "Verify Tariff Rate",
  description: "Marks a tariff rate row as verified by an operator, confirming its source and as-of date.",
  status: "active",
  parameterConfiguration: {
    rateRowId: reqStr(),
    hsCode: reqStr(),
    jurisdictionCode: reqStr(),
    ratePercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceBorderPhase = defineCreateObjectAction({
  objectType: objBorderOperation,
  apiName: "advance-border-phase",
  displayName: "Advance Border Phase",
  description: "Advances the current phase of a border operation through the operation graph.",
  status: "active",
  parameterConfiguration: {
    operationId: reqStr(),
    originJurisdiction: reqStr(),
    destinationJurisdiction: reqStr(),
    currentPhase: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
