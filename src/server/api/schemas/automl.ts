import { z } from "zod";

import {
  Connection,
  ObjectPosition,
} from "@/app/[lng]/automl/data/fusion/[id]/_components/schema";

// -------------------- Data Fusion & Metadata --------------------

/**
 * Data fusion that the editor saves. `position` holds the place of each table
 * on the canvas.
 */
export const SaveDataFusionSchema = z.object({
  fusion_id: z.number(),
  target_dataset_id: z.number(),
  dataset_ids: z.array(z.string()),
  primary_keys: z.array(z.string()),
  relationships: z.array(z.custom<Connection>()),
  position: z.array(z.custom<ObjectPosition>()),
});

/**
 * Data fusion as the AutoMind API returns it. The lists are strings: IDs and
 * keys with commas, relationships and positions as JSON.
 */
export const ViewDataFusionSchema = z.object({
  fusion_id: z.number(),
  target_dataset_id: z.number(),
  dataset_ids: z.string(),
  primary_keys: z.string(),
  relationships: z.string(),
  position: z.string(),
});

/**
 * Request for the metadata prompt of a dataset. The procedure does not pass
 * `force` to the API.
 */
export const GenerateMetadataPrompt = z.object({
  dataset_id: z.number(),
  target_column: z.string(),
  force: z.optional(z.boolean()),
});

// -------------------- Core Enums & Base Types --------------------

/** Schema of {@link DataQualityType}. */
export const DataQualityTypeSchema = z.enum(["High", "Medium", "Low"]);
/** Level of a data quality issue or strength. */
export type DataQualityType = z.infer<typeof DataQualityTypeSchema>;

/** Schema of {@link OverallQuality}. */
export const OverallQualitySchema = z.enum(["Good", "Bad"]);
/** Overall quality of a dataset. */
export type OverallQuality = z.infer<typeof OverallQualitySchema>;

/** Schema of {@link MLTask}. */
export const MLTaskSchema = z.enum(["REGRESSION", "CLASSIFICATION"]);
/** Kind of machine learning task. */
export type MLTask = z.infer<typeof MLTaskSchema>;

/** Schema of {@link DCMissingValuesImputation}. */
export const DCMissingValuesImputationSchema = z.enum([
  "Mean",
  "Median",
  "Mode",
  "Drop",
]);
/** Method for missing values: fill them with a statistic, or drop them. */
export type DCMissingValuesImputation = z.infer<
  typeof DCMissingValuesImputationSchema
>;

/** Schema of {@link DCSampling}. */
export const DCSamplingSchema = z.enum(["Upsampling", "Downsampling"]);
/** Method that balances the classes. */
export type DCSampling = z.infer<typeof DCSamplingSchema>;

/** Schema of {@link FEIndexingOrEncoding}. */
export const FEIndexingOrEncodingSchema = z.enum(["OneHot", "Label"]);
/** Method that encodes a categorical column. */
export type FEIndexingOrEncoding = z.infer<typeof FEIndexingOrEncodingSchema>;

/** Schema of {@link FETransformation}. */
export const FETransformationSchema = z.enum(["Log", "Sqrt"]);
/** Mathematical transformation of a numeric column. */
export type FETransformation = z.infer<typeof FETransformationSchema>;

/** Schema of {@link FEExtraction}. */
export const FEExtractionSchema = z.enum(["PCA", "ICA"]);
/** Method that extracts components from features. */
export type FEExtraction = z.infer<typeof FEExtractionSchema>;

/** Schema of {@link CrossValidationMethod}. */
export const CrossValidationMethodSchema = z.enum(["KFold", "StratifiedKFold"]);
/** Method that splits the data for cross-validation. */
export type CrossValidationMethod = z.infer<typeof CrossValidationMethodSchema>;

/** Schema of {@link EvaluationMetric}. */
export const EvaluationMetricSchema = z.enum(["Accuracy", "F1Score", "MSE"]);
/** Metric that scores a model. */
export type EvaluationMetric = z.infer<typeof EvaluationMetricSchema>;

// -------------------- Data Quality Reporting --------------------

/** Schema of {@link Issue}. */
export const IssueSchema = z.object({
  type: DataQualityTypeSchema,
  columns: z.array(z.string()),
  description: z.string(),
});
/** Data quality problem, with the columns that have it. */
export type Issue = z.infer<typeof IssueSchema>;

/** Schema of {@link Strength}. */
export const StrengthSchema = z.object({
  type: DataQualityTypeSchema,
  description: z.string(),
});
/** Good property of the data. */
export type Strength = z.infer<typeof StrengthSchema>;

/** Schema of {@link DataQualityReport}. */
export const DataQualityReportSchema = z.object({
  overall_quality: OverallQualitySchema,
  summary: z.string(),
  issues: z.array(IssueSchema),
  strengths: z.array(StrengthSchema),
});
/** Assessment of a dataset by the LLM. */
export type DataQualityReport = z.infer<typeof DataQualityReportSchema>;

// -------------------- Data Cleaning Recommendations --------------------

/** Schema of {@link MissingValueRecommendation}. */
export const MissingValueRecommendationSchema = z.object({
  column: z.string(),
  methods: z.array(DCMissingValuesImputationSchema),
});
/** Recommended methods for the missing values of a column. */
export type MissingValueRecommendation = z.infer<
  typeof MissingValueRecommendationSchema
>;

/** Schema of {@link SamplingRecommendation}. */
export const SamplingRecommendationSchema = z.object({
  column: z.string(),
  methods: z.array(DCSamplingSchema),
});
/** Recommended sampling methods for a column. */
export type SamplingRecommendation = z.infer<
  typeof SamplingRecommendationSchema
>;

/** Schema of {@link DataCleaningRecommendations}. */
export const DataCleaningRecommendationsSchema = z.object({
  missing_values: z.array(MissingValueRecommendationSchema),
  sampling: z.array(SamplingRecommendationSchema),
});
/** All recommendations for data cleaning. */
export type DataCleaningRecommendations = z.infer<
  typeof DataCleaningRecommendationsSchema
>;

// -------------------- Feature Engineering Recommendations --------------------

/** Schema of {@link IndexingOrEncodingRecommendation}. */
export const IndexingOrEncodingRecommendationSchema = z.object({
  column: z.string(),
  methods: z.array(FEIndexingOrEncodingSchema),
});
/** Recommended encodings of a column. */
export type IndexingOrEncodingRecommendation = z.infer<
  typeof IndexingOrEncodingRecommendationSchema
>;

/** Schema of {@link TransformationRecommendation}. */
export const TransformationRecommendationSchema = z.object({
  column: z.string(),
  methods: z.array(FETransformationSchema),
});
/** Recommended transformations of a column. */
export type TransformationRecommendation = z.infer<
  typeof TransformationRecommendationSchema
>;

/** Schema of {@link FeatureExtractionRecommendation}. */
export const FeatureExtractionRecommendationSchema = z.object({
  column: z.string(),
  methods: z.array(FEExtractionSchema),
});
/** Recommended extraction methods for a column. */
export type FeatureExtractionRecommendation = z.infer<
  typeof FeatureExtractionRecommendationSchema
>;

/** Schema of {@link FeatureEngineeringRecommendations}. */
export const FeatureEngineeringRecommendationsSchema = z.object({
  encoding: z.array(IndexingOrEncodingRecommendationSchema),
  transformation: z.array(TransformationRecommendationSchema),
  extraction: z.array(FeatureExtractionRecommendationSchema),
});
/** All recommendations for feature engineering. */
export type FeatureEngineeringRecommendations = z.infer<
  typeof FeatureEngineeringRecommendationsSchema
>;

// -------------------- Modeling & Algorithms --------------------

/** Schema of {@link RecommendedAlgorithm}. */
export const RecommendedAlgorithmSchema = z.object({
  name: z.string(),
  reason: z.string(),
  params: z.record(z.string(), z.unknown()),
});
/** Algorithm that the LLM recommends, with the reason and its parameters. */
export type RecommendedAlgorithm = z.infer<typeof RecommendedAlgorithmSchema>;

/** Schema of {@link CrossValidation}. */
export const CrossValidationSchema = z.object({
  method: CrossValidationMethodSchema,
  folds: z.number().int(),
  stratified: z.boolean(),
});
/** Recommended cross-validation. */
export type CrossValidation = z.infer<typeof CrossValidationSchema>;

/** Schema of {@link ModelingApproach}. */
export const ModelingApproachSchema = z.object({
  task_type: MLTaskSchema,
  target: z.string(),
  recommended_algorithm: RecommendedAlgorithmSchema,
  evaluation_metrics: z.array(EvaluationMetricSchema),
  cross_validation: CrossValidationSchema,
  data_cleaning: DataCleaningRecommendationsSchema,
  feature_engineering: FeatureEngineeringRecommendationsSchema,
  test_size: z.number(),
  validation_size: z.number(),
});
/**
 * One complete plan by the LLM for a target column: the task, the algorithm,
 * the metrics and the data processing.
 */
export type ModelingApproach = z.infer<typeof ModelingApproachSchema>;

/** Schema of {@link LLMResponse}. */
export const LLMResponseSchema = z.object({
  data_quality_report: DataQualityReportSchema,
  modeling_approaches: z.array(ModelingApproachSchema),
});
/**
 * Response of the LLM: a data quality report and one or more modeling
 * approaches.
 */
export type LLMResponse = z.infer<typeof LLMResponseSchema>;

// -------------------- Processing Options & Applier --------------------

/** Schema of {@link ChoosedMethods}. */
export const ChoosedMethodsSchema = z.record(
  z.coerce.number(),
  z.array(z.boolean()),
);
/**
 * Methods that the user selected. The key is the index of the recommendation,
 * and each value tells if the method at that position is selected.
 */
export type ChoosedMethods = z.infer<typeof ChoosedMethodsSchema>;

/** Schema of {@link DataCleaningOptions}. */
export const DataCleaningOptionsSchema = z.object({
  // Key represents the recommendation index; Value represents chosen methods
  missing_values: ChoosedMethodsSchema.optional(),
  sampling: ChoosedMethodsSchema.optional(),
});
/** Selected methods for data cleaning. */
export type DataCleaningOptions = z.infer<typeof DataCleaningOptionsSchema>;

/** Schema of {@link FeatureEngineeringOptions}. */
export const FeatureEngineeringOptionsSchema = z.object({
  transformation: ChoosedMethodsSchema.optional(),
  encoding: ChoosedMethodsSchema.optional(),
  extraction: ChoosedMethodsSchema.optional(),
});
/** Selected methods for feature engineering. */
export type FeatureEngineeringOptions = z.infer<
  typeof FeatureEngineeringOptionsSchema
>;

/** Schema of {@link TaskOptions}. */
export const TaskOptionsSchema = z.object({
  type: MLTaskSchema,
  discretize: z.boolean(),
  bins_or_quantiles: z.array(z.number()).optional(),
  labels: z.array(z.string()).optional(),
});
/**
 * Task of the model. `discretize` converts the target to classes, with the
 * given bins or quantiles and labels.
 */
export type TaskOptions = z.infer<typeof TaskOptionsSchema>;

/** Schema of {@link ApplierProcessingBody}. */
export const ApplierProcessingBodySchema = z.object({
  only_cleaning: z.boolean().optional(),
  data_cleaning_options: DataCleaningOptionsSchema.optional(),
  feature_engineering_options: FeatureEngineeringOptionsSchema.optional(),
  task_options: TaskOptionsSchema.optional(),
});
/**
 * Processing that the AutoMind API applies to a dataset. Each part is optional.
 */
export type ApplierProcessingBody = z.infer<typeof ApplierProcessingBodySchema>;
