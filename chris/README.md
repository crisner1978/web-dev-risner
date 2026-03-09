# AI Experiments - Chris

Exploring various AI applications and testing methodologies.

## Experiments

- [x] Generate synthetic YMM Specs/Reviews (using specs.vin for deterministic evals)
  - [x] fetch [Specs](https://specs.vin/{vin}) data
  - [x] fetch [Reviews Edmunds](https://fetch.do/www.edmunds.com/mobilerest/mobile-rest-reviews/{make}/{model}/{year}/{bodyStyle}/editorial) data
  - [x] generateObject with OpenAI Structured Outputs
  - [x] deterministic tests with evalite
- [x] Inspect Photos for damage (using pre-defined images for true/false test cases)
  - [x] generateObject with OpenAI Structured Outputs
  - [x] deterministic tests with evalite
- [x] Extract owner/vin/lien details off of a title image
  - [x] generateObject with OpenAI Structured Outputs
  - [x] deterministic tests with evalite
- [x] Extract owner/vin/lien details off of a title/registration application image
  - [x] generateObject with OpenAI Structured Outputs
  - [x] deterministic tests with evalite
- [ ] TBD: Deal Structuring & Origination by Lender
  - [ ] generateObject with OpenAI Structured Outputs
  - [ ] deterministic tests with evalite

## Type System Architecture

### Classification Flow

The system uses a multi-stage classification system with type transformations at each stage:

1. **Classification Tools**

   - Image Classification Tool Types:
     ```typescript
     ;['vehicle_image', 'title_image', 'application_image']
     ```
   - Document Classification Tool Types:
     ```typescript
     ;['title', 'registration']
     ```

2. **Classifier Agents**

   - Image Classifier:
     ```typescript
     vehicle_image    -> damage
     title_image     -> title
     application_image -> registration
     ```
   - Document Classifier:
     ```typescript
     // Uses analysis types directly
     title -> title
     registration -> registration
     ```

3. **Analysis Types** (Schema)

   ```typescript
   ;['title', 'registration', 'damage', 'specs']
   ```

4. **Service Types**
   ```typescript
   damage       -> IMAGE_ANALYSIS
   specs        -> SPECS_REVIEW
   registration -> REGISTRATION_REVIEW
   title        -> TITLE_REVIEW
   ```

### Type Flow Example

```mermaid
graph LR
    A[Image Tool] -->|vehicle_image| B[Image Classifier]
    B -->|damage| C[Orchestrator]
    C -->|IMAGE_ANALYSIS| D[Response]
```

## System Components

1. **Classifiers**

   - `ImageClassifierAgent`: Classifies images using AI vision
   - `DocumentClassifierAgent`: Classifies document types

2. **Orchestrator**

   - Coordinates analysis flow
   - Routes requests to appropriate services
   - Handles type transformations

3. **Analysis Services**
   - Title Analysis
   - Registration Analysis
   - Damage Analysis
   - VIN Analysis

## API Endpoints

- `POST /analyze`: Main analysis endpoint
- `GET /analyze/:identifier`: Analysis by VIN or ID
- `GET /analyze-report/:vin`: Vehicle report analysis
- `GET /analyze-title`: Title document analysis
