
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model Website
 * 
 */
export type Website = $Result.DefaultSelection<Prisma.$WebsitePayload>
/**
 * Model Audit
 * 
 */
export type Audit = $Result.DefaultSelection<Prisma.$AuditPayload>
/**
 * Model CrawledPage
 * 
 */
export type CrawledPage = $Result.DefaultSelection<Prisma.$CrawledPagePayload>
/**
 * Model SEOIssue
 * 
 */
export type SEOIssue = $Result.DefaultSelection<Prisma.$SEOIssuePayload>
/**
 * Model BrokenLink
 * 
 */
export type BrokenLink = $Result.DefaultSelection<Prisma.$BrokenLinkPayload>
/**
 * Model PerformanceResult
 * 
 */
export type PerformanceResult = $Result.DefaultSelection<Prisma.$PerformanceResultPayload>
/**
 * Model TechnicalSEOResult
 * 
 */
export type TechnicalSEOResult = $Result.DefaultSelection<Prisma.$TechnicalSEOResultPayload>
/**
 * Model AccessibilityIssue
 * 
 */
export type AccessibilityIssue = $Result.DefaultSelection<Prisma.$AccessibilityIssuePayload>
/**
 * Model AuditHistory
 * 
 */
export type AuditHistory = $Result.DefaultSelection<Prisma.$AuditHistoryPayload>
/**
 * Model Report
 * 
 */
export type Report = $Result.DefaultSelection<Prisma.$ReportPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const AuditStatus: {
  QUEUED: 'QUEUED',
  CRAWLING: 'CRAWLING',
  AUDITING: 'AUDITING',
  COMPLETED: 'COMPLETED',
  FAILED: 'FAILED'
};

export type AuditStatus = (typeof AuditStatus)[keyof typeof AuditStatus]


export const IssueSeverity: {
  CRITICAL: 'CRITICAL',
  HIGH: 'HIGH',
  MEDIUM: 'MEDIUM',
  LOW: 'LOW'
};

export type IssueSeverity = (typeof IssueSeverity)[keyof typeof IssueSeverity]


export const CheckStatus: {
  PASSED: 'PASSED',
  FAILED: 'FAILED',
  WARNING: 'WARNING',
  NOT_CHECKED: 'NOT_CHECKED'
};

export type CheckStatus = (typeof CheckStatus)[keyof typeof CheckStatus]


export const LinkType: {
  INTERNAL: 'INTERNAL',
  EXTERNAL: 'EXTERNAL'
};

export type LinkType = (typeof LinkType)[keyof typeof LinkType]


export const DeviceFormFactor: {
  DESKTOP: 'DESKTOP',
  MOBILE: 'MOBILE'
};

export type DeviceFormFactor = (typeof DeviceFormFactor)[keyof typeof DeviceFormFactor]

}

export type AuditStatus = $Enums.AuditStatus

export const AuditStatus: typeof $Enums.AuditStatus

export type IssueSeverity = $Enums.IssueSeverity

export const IssueSeverity: typeof $Enums.IssueSeverity

export type CheckStatus = $Enums.CheckStatus

export const CheckStatus: typeof $Enums.CheckStatus

export type LinkType = $Enums.LinkType

export const LinkType: typeof $Enums.LinkType

export type DeviceFormFactor = $Enums.DeviceFormFactor

export const DeviceFormFactor: typeof $Enums.DeviceFormFactor

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.website`: Exposes CRUD operations for the **Website** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Websites
    * const websites = await prisma.website.findMany()
    * ```
    */
  get website(): Prisma.WebsiteDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.audit`: Exposes CRUD operations for the **Audit** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Audits
    * const audits = await prisma.audit.findMany()
    * ```
    */
  get audit(): Prisma.AuditDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.crawledPage`: Exposes CRUD operations for the **CrawledPage** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CrawledPages
    * const crawledPages = await prisma.crawledPage.findMany()
    * ```
    */
  get crawledPage(): Prisma.CrawledPageDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.sEOIssue`: Exposes CRUD operations for the **SEOIssue** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SEOIssues
    * const sEOIssues = await prisma.sEOIssue.findMany()
    * ```
    */
  get sEOIssue(): Prisma.SEOIssueDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.brokenLink`: Exposes CRUD operations for the **BrokenLink** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more BrokenLinks
    * const brokenLinks = await prisma.brokenLink.findMany()
    * ```
    */
  get brokenLink(): Prisma.BrokenLinkDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.performanceResult`: Exposes CRUD operations for the **PerformanceResult** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PerformanceResults
    * const performanceResults = await prisma.performanceResult.findMany()
    * ```
    */
  get performanceResult(): Prisma.PerformanceResultDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.technicalSEOResult`: Exposes CRUD operations for the **TechnicalSEOResult** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more TechnicalSEOResults
    * const technicalSEOResults = await prisma.technicalSEOResult.findMany()
    * ```
    */
  get technicalSEOResult(): Prisma.TechnicalSEOResultDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.accessibilityIssue`: Exposes CRUD operations for the **AccessibilityIssue** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AccessibilityIssues
    * const accessibilityIssues = await prisma.accessibilityIssue.findMany()
    * ```
    */
  get accessibilityIssue(): Prisma.AccessibilityIssueDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.auditHistory`: Exposes CRUD operations for the **AuditHistory** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AuditHistories
    * const auditHistories = await prisma.auditHistory.findMany()
    * ```
    */
  get auditHistory(): Prisma.AuditHistoryDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.report`: Exposes CRUD operations for the **Report** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Reports
    * const reports = await prisma.report.findMany()
    * ```
    */
  get report(): Prisma.ReportDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.0
   * Query Engine version: 2ba551f319ab1df4bc874a89965d8b3641056773
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    User: 'User',
    Website: 'Website',
    Audit: 'Audit',
    CrawledPage: 'CrawledPage',
    SEOIssue: 'SEOIssue',
    BrokenLink: 'BrokenLink',
    PerformanceResult: 'PerformanceResult',
    TechnicalSEOResult: 'TechnicalSEOResult',
    AccessibilityIssue: 'AccessibilityIssue',
    AuditHistory: 'AuditHistory',
    Report: 'Report'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "user" | "website" | "audit" | "crawledPage" | "sEOIssue" | "brokenLink" | "performanceResult" | "technicalSEOResult" | "accessibilityIssue" | "auditHistory" | "report"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      Website: {
        payload: Prisma.$WebsitePayload<ExtArgs>
        fields: Prisma.WebsiteFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WebsiteFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebsitePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WebsiteFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebsitePayload>
          }
          findFirst: {
            args: Prisma.WebsiteFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebsitePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WebsiteFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebsitePayload>
          }
          findMany: {
            args: Prisma.WebsiteFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebsitePayload>[]
          }
          create: {
            args: Prisma.WebsiteCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebsitePayload>
          }
          createMany: {
            args: Prisma.WebsiteCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WebsiteCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebsitePayload>[]
          }
          delete: {
            args: Prisma.WebsiteDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebsitePayload>
          }
          update: {
            args: Prisma.WebsiteUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebsitePayload>
          }
          deleteMany: {
            args: Prisma.WebsiteDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WebsiteUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.WebsiteUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebsitePayload>[]
          }
          upsert: {
            args: Prisma.WebsiteUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebsitePayload>
          }
          aggregate: {
            args: Prisma.WebsiteAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWebsite>
          }
          groupBy: {
            args: Prisma.WebsiteGroupByArgs<ExtArgs>
            result: $Utils.Optional<WebsiteGroupByOutputType>[]
          }
          count: {
            args: Prisma.WebsiteCountArgs<ExtArgs>
            result: $Utils.Optional<WebsiteCountAggregateOutputType> | number
          }
        }
      }
      Audit: {
        payload: Prisma.$AuditPayload<ExtArgs>
        fields: Prisma.AuditFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AuditFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AuditFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditPayload>
          }
          findFirst: {
            args: Prisma.AuditFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AuditFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditPayload>
          }
          findMany: {
            args: Prisma.AuditFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditPayload>[]
          }
          create: {
            args: Prisma.AuditCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditPayload>
          }
          createMany: {
            args: Prisma.AuditCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AuditCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditPayload>[]
          }
          delete: {
            args: Prisma.AuditDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditPayload>
          }
          update: {
            args: Prisma.AuditUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditPayload>
          }
          deleteMany: {
            args: Prisma.AuditDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AuditUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AuditUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditPayload>[]
          }
          upsert: {
            args: Prisma.AuditUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditPayload>
          }
          aggregate: {
            args: Prisma.AuditAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAudit>
          }
          groupBy: {
            args: Prisma.AuditGroupByArgs<ExtArgs>
            result: $Utils.Optional<AuditGroupByOutputType>[]
          }
          count: {
            args: Prisma.AuditCountArgs<ExtArgs>
            result: $Utils.Optional<AuditCountAggregateOutputType> | number
          }
        }
      }
      CrawledPage: {
        payload: Prisma.$CrawledPagePayload<ExtArgs>
        fields: Prisma.CrawledPageFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CrawledPageFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CrawledPagePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CrawledPageFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CrawledPagePayload>
          }
          findFirst: {
            args: Prisma.CrawledPageFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CrawledPagePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CrawledPageFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CrawledPagePayload>
          }
          findMany: {
            args: Prisma.CrawledPageFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CrawledPagePayload>[]
          }
          create: {
            args: Prisma.CrawledPageCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CrawledPagePayload>
          }
          createMany: {
            args: Prisma.CrawledPageCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CrawledPageCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CrawledPagePayload>[]
          }
          delete: {
            args: Prisma.CrawledPageDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CrawledPagePayload>
          }
          update: {
            args: Prisma.CrawledPageUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CrawledPagePayload>
          }
          deleteMany: {
            args: Prisma.CrawledPageDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CrawledPageUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CrawledPageUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CrawledPagePayload>[]
          }
          upsert: {
            args: Prisma.CrawledPageUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CrawledPagePayload>
          }
          aggregate: {
            args: Prisma.CrawledPageAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCrawledPage>
          }
          groupBy: {
            args: Prisma.CrawledPageGroupByArgs<ExtArgs>
            result: $Utils.Optional<CrawledPageGroupByOutputType>[]
          }
          count: {
            args: Prisma.CrawledPageCountArgs<ExtArgs>
            result: $Utils.Optional<CrawledPageCountAggregateOutputType> | number
          }
        }
      }
      SEOIssue: {
        payload: Prisma.$SEOIssuePayload<ExtArgs>
        fields: Prisma.SEOIssueFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SEOIssueFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SEOIssuePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SEOIssueFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SEOIssuePayload>
          }
          findFirst: {
            args: Prisma.SEOIssueFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SEOIssuePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SEOIssueFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SEOIssuePayload>
          }
          findMany: {
            args: Prisma.SEOIssueFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SEOIssuePayload>[]
          }
          create: {
            args: Prisma.SEOIssueCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SEOIssuePayload>
          }
          createMany: {
            args: Prisma.SEOIssueCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SEOIssueCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SEOIssuePayload>[]
          }
          delete: {
            args: Prisma.SEOIssueDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SEOIssuePayload>
          }
          update: {
            args: Prisma.SEOIssueUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SEOIssuePayload>
          }
          deleteMany: {
            args: Prisma.SEOIssueDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SEOIssueUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SEOIssueUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SEOIssuePayload>[]
          }
          upsert: {
            args: Prisma.SEOIssueUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SEOIssuePayload>
          }
          aggregate: {
            args: Prisma.SEOIssueAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSEOIssue>
          }
          groupBy: {
            args: Prisma.SEOIssueGroupByArgs<ExtArgs>
            result: $Utils.Optional<SEOIssueGroupByOutputType>[]
          }
          count: {
            args: Prisma.SEOIssueCountArgs<ExtArgs>
            result: $Utils.Optional<SEOIssueCountAggregateOutputType> | number
          }
        }
      }
      BrokenLink: {
        payload: Prisma.$BrokenLinkPayload<ExtArgs>
        fields: Prisma.BrokenLinkFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BrokenLinkFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BrokenLinkPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BrokenLinkFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BrokenLinkPayload>
          }
          findFirst: {
            args: Prisma.BrokenLinkFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BrokenLinkPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BrokenLinkFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BrokenLinkPayload>
          }
          findMany: {
            args: Prisma.BrokenLinkFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BrokenLinkPayload>[]
          }
          create: {
            args: Prisma.BrokenLinkCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BrokenLinkPayload>
          }
          createMany: {
            args: Prisma.BrokenLinkCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.BrokenLinkCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BrokenLinkPayload>[]
          }
          delete: {
            args: Prisma.BrokenLinkDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BrokenLinkPayload>
          }
          update: {
            args: Prisma.BrokenLinkUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BrokenLinkPayload>
          }
          deleteMany: {
            args: Prisma.BrokenLinkDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BrokenLinkUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.BrokenLinkUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BrokenLinkPayload>[]
          }
          upsert: {
            args: Prisma.BrokenLinkUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BrokenLinkPayload>
          }
          aggregate: {
            args: Prisma.BrokenLinkAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBrokenLink>
          }
          groupBy: {
            args: Prisma.BrokenLinkGroupByArgs<ExtArgs>
            result: $Utils.Optional<BrokenLinkGroupByOutputType>[]
          }
          count: {
            args: Prisma.BrokenLinkCountArgs<ExtArgs>
            result: $Utils.Optional<BrokenLinkCountAggregateOutputType> | number
          }
        }
      }
      PerformanceResult: {
        payload: Prisma.$PerformanceResultPayload<ExtArgs>
        fields: Prisma.PerformanceResultFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PerformanceResultFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PerformanceResultPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PerformanceResultFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PerformanceResultPayload>
          }
          findFirst: {
            args: Prisma.PerformanceResultFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PerformanceResultPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PerformanceResultFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PerformanceResultPayload>
          }
          findMany: {
            args: Prisma.PerformanceResultFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PerformanceResultPayload>[]
          }
          create: {
            args: Prisma.PerformanceResultCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PerformanceResultPayload>
          }
          createMany: {
            args: Prisma.PerformanceResultCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PerformanceResultCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PerformanceResultPayload>[]
          }
          delete: {
            args: Prisma.PerformanceResultDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PerformanceResultPayload>
          }
          update: {
            args: Prisma.PerformanceResultUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PerformanceResultPayload>
          }
          deleteMany: {
            args: Prisma.PerformanceResultDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PerformanceResultUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PerformanceResultUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PerformanceResultPayload>[]
          }
          upsert: {
            args: Prisma.PerformanceResultUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PerformanceResultPayload>
          }
          aggregate: {
            args: Prisma.PerformanceResultAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePerformanceResult>
          }
          groupBy: {
            args: Prisma.PerformanceResultGroupByArgs<ExtArgs>
            result: $Utils.Optional<PerformanceResultGroupByOutputType>[]
          }
          count: {
            args: Prisma.PerformanceResultCountArgs<ExtArgs>
            result: $Utils.Optional<PerformanceResultCountAggregateOutputType> | number
          }
        }
      }
      TechnicalSEOResult: {
        payload: Prisma.$TechnicalSEOResultPayload<ExtArgs>
        fields: Prisma.TechnicalSEOResultFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TechnicalSEOResultFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TechnicalSEOResultPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TechnicalSEOResultFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TechnicalSEOResultPayload>
          }
          findFirst: {
            args: Prisma.TechnicalSEOResultFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TechnicalSEOResultPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TechnicalSEOResultFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TechnicalSEOResultPayload>
          }
          findMany: {
            args: Prisma.TechnicalSEOResultFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TechnicalSEOResultPayload>[]
          }
          create: {
            args: Prisma.TechnicalSEOResultCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TechnicalSEOResultPayload>
          }
          createMany: {
            args: Prisma.TechnicalSEOResultCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TechnicalSEOResultCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TechnicalSEOResultPayload>[]
          }
          delete: {
            args: Prisma.TechnicalSEOResultDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TechnicalSEOResultPayload>
          }
          update: {
            args: Prisma.TechnicalSEOResultUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TechnicalSEOResultPayload>
          }
          deleteMany: {
            args: Prisma.TechnicalSEOResultDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TechnicalSEOResultUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TechnicalSEOResultUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TechnicalSEOResultPayload>[]
          }
          upsert: {
            args: Prisma.TechnicalSEOResultUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TechnicalSEOResultPayload>
          }
          aggregate: {
            args: Prisma.TechnicalSEOResultAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTechnicalSEOResult>
          }
          groupBy: {
            args: Prisma.TechnicalSEOResultGroupByArgs<ExtArgs>
            result: $Utils.Optional<TechnicalSEOResultGroupByOutputType>[]
          }
          count: {
            args: Prisma.TechnicalSEOResultCountArgs<ExtArgs>
            result: $Utils.Optional<TechnicalSEOResultCountAggregateOutputType> | number
          }
        }
      }
      AccessibilityIssue: {
        payload: Prisma.$AccessibilityIssuePayload<ExtArgs>
        fields: Prisma.AccessibilityIssueFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AccessibilityIssueFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccessibilityIssuePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AccessibilityIssueFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccessibilityIssuePayload>
          }
          findFirst: {
            args: Prisma.AccessibilityIssueFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccessibilityIssuePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AccessibilityIssueFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccessibilityIssuePayload>
          }
          findMany: {
            args: Prisma.AccessibilityIssueFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccessibilityIssuePayload>[]
          }
          create: {
            args: Prisma.AccessibilityIssueCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccessibilityIssuePayload>
          }
          createMany: {
            args: Prisma.AccessibilityIssueCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AccessibilityIssueCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccessibilityIssuePayload>[]
          }
          delete: {
            args: Prisma.AccessibilityIssueDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccessibilityIssuePayload>
          }
          update: {
            args: Prisma.AccessibilityIssueUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccessibilityIssuePayload>
          }
          deleteMany: {
            args: Prisma.AccessibilityIssueDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AccessibilityIssueUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AccessibilityIssueUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccessibilityIssuePayload>[]
          }
          upsert: {
            args: Prisma.AccessibilityIssueUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccessibilityIssuePayload>
          }
          aggregate: {
            args: Prisma.AccessibilityIssueAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAccessibilityIssue>
          }
          groupBy: {
            args: Prisma.AccessibilityIssueGroupByArgs<ExtArgs>
            result: $Utils.Optional<AccessibilityIssueGroupByOutputType>[]
          }
          count: {
            args: Prisma.AccessibilityIssueCountArgs<ExtArgs>
            result: $Utils.Optional<AccessibilityIssueCountAggregateOutputType> | number
          }
        }
      }
      AuditHistory: {
        payload: Prisma.$AuditHistoryPayload<ExtArgs>
        fields: Prisma.AuditHistoryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AuditHistoryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditHistoryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AuditHistoryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditHistoryPayload>
          }
          findFirst: {
            args: Prisma.AuditHistoryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditHistoryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AuditHistoryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditHistoryPayload>
          }
          findMany: {
            args: Prisma.AuditHistoryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditHistoryPayload>[]
          }
          create: {
            args: Prisma.AuditHistoryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditHistoryPayload>
          }
          createMany: {
            args: Prisma.AuditHistoryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AuditHistoryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditHistoryPayload>[]
          }
          delete: {
            args: Prisma.AuditHistoryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditHistoryPayload>
          }
          update: {
            args: Prisma.AuditHistoryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditHistoryPayload>
          }
          deleteMany: {
            args: Prisma.AuditHistoryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AuditHistoryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AuditHistoryUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditHistoryPayload>[]
          }
          upsert: {
            args: Prisma.AuditHistoryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditHistoryPayload>
          }
          aggregate: {
            args: Prisma.AuditHistoryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAuditHistory>
          }
          groupBy: {
            args: Prisma.AuditHistoryGroupByArgs<ExtArgs>
            result: $Utils.Optional<AuditHistoryGroupByOutputType>[]
          }
          count: {
            args: Prisma.AuditHistoryCountArgs<ExtArgs>
            result: $Utils.Optional<AuditHistoryCountAggregateOutputType> | number
          }
        }
      }
      Report: {
        payload: Prisma.$ReportPayload<ExtArgs>
        fields: Prisma.ReportFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ReportFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ReportFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload>
          }
          findFirst: {
            args: Prisma.ReportFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ReportFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload>
          }
          findMany: {
            args: Prisma.ReportFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload>[]
          }
          create: {
            args: Prisma.ReportCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload>
          }
          createMany: {
            args: Prisma.ReportCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ReportCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload>[]
          }
          delete: {
            args: Prisma.ReportDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload>
          }
          update: {
            args: Prisma.ReportUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload>
          }
          deleteMany: {
            args: Prisma.ReportDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ReportUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ReportUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload>[]
          }
          upsert: {
            args: Prisma.ReportUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload>
          }
          aggregate: {
            args: Prisma.ReportAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateReport>
          }
          groupBy: {
            args: Prisma.ReportGroupByArgs<ExtArgs>
            result: $Utils.Optional<ReportGroupByOutputType>[]
          }
          count: {
            args: Prisma.ReportCountArgs<ExtArgs>
            result: $Utils.Optional<ReportCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    user?: UserOmit
    website?: WebsiteOmit
    audit?: AuditOmit
    crawledPage?: CrawledPageOmit
    sEOIssue?: SEOIssueOmit
    brokenLink?: BrokenLinkOmit
    performanceResult?: PerformanceResultOmit
    technicalSEOResult?: TechnicalSEOResultOmit
    accessibilityIssue?: AccessibilityIssueOmit
    auditHistory?: AuditHistoryOmit
    report?: ReportOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    websites: number
    audits: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    websites?: boolean | UserCountOutputTypeCountWebsitesArgs
    audits?: boolean | UserCountOutputTypeCountAuditsArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountWebsitesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WebsiteWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountAuditsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AuditWhereInput
  }


  /**
   * Count Type WebsiteCountOutputType
   */

  export type WebsiteCountOutputType = {
    audits: number
    auditHistories: number
  }

  export type WebsiteCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    audits?: boolean | WebsiteCountOutputTypeCountAuditsArgs
    auditHistories?: boolean | WebsiteCountOutputTypeCountAuditHistoriesArgs
  }

  // Custom InputTypes
  /**
   * WebsiteCountOutputType without action
   */
  export type WebsiteCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebsiteCountOutputType
     */
    select?: WebsiteCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * WebsiteCountOutputType without action
   */
  export type WebsiteCountOutputTypeCountAuditsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AuditWhereInput
  }

  /**
   * WebsiteCountOutputType without action
   */
  export type WebsiteCountOutputTypeCountAuditHistoriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AuditHistoryWhereInput
  }


  /**
   * Count Type AuditCountOutputType
   */

  export type AuditCountOutputType = {
    crawledPages: number
    seoIssues: number
    brokenLinks: number
    performanceResults: number
    technicalSeoResults: number
    accessibilityIssues: number
  }

  export type AuditCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    crawledPages?: boolean | AuditCountOutputTypeCountCrawledPagesArgs
    seoIssues?: boolean | AuditCountOutputTypeCountSeoIssuesArgs
    brokenLinks?: boolean | AuditCountOutputTypeCountBrokenLinksArgs
    performanceResults?: boolean | AuditCountOutputTypeCountPerformanceResultsArgs
    technicalSeoResults?: boolean | AuditCountOutputTypeCountTechnicalSeoResultsArgs
    accessibilityIssues?: boolean | AuditCountOutputTypeCountAccessibilityIssuesArgs
  }

  // Custom InputTypes
  /**
   * AuditCountOutputType without action
   */
  export type AuditCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditCountOutputType
     */
    select?: AuditCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * AuditCountOutputType without action
   */
  export type AuditCountOutputTypeCountCrawledPagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CrawledPageWhereInput
  }

  /**
   * AuditCountOutputType without action
   */
  export type AuditCountOutputTypeCountSeoIssuesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SEOIssueWhereInput
  }

  /**
   * AuditCountOutputType without action
   */
  export type AuditCountOutputTypeCountBrokenLinksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BrokenLinkWhereInput
  }

  /**
   * AuditCountOutputType without action
   */
  export type AuditCountOutputTypeCountPerformanceResultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PerformanceResultWhereInput
  }

  /**
   * AuditCountOutputType without action
   */
  export type AuditCountOutputTypeCountTechnicalSeoResultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TechnicalSEOResultWhereInput
  }

  /**
   * AuditCountOutputType without action
   */
  export type AuditCountOutputTypeCountAccessibilityIssuesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AccessibilityIssueWhereInput
  }


  /**
   * Count Type CrawledPageCountOutputType
   */

  export type CrawledPageCountOutputType = {
    seoIssues: number
  }

  export type CrawledPageCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    seoIssues?: boolean | CrawledPageCountOutputTypeCountSeoIssuesArgs
  }

  // Custom InputTypes
  /**
   * CrawledPageCountOutputType without action
   */
  export type CrawledPageCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrawledPageCountOutputType
     */
    select?: CrawledPageCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CrawledPageCountOutputType without action
   */
  export type CrawledPageCountOutputTypeCountSeoIssuesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SEOIssueWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    email: string | null
    passwordHash: string | null
    fullName: string | null
    companyName: string | null
    agencyLogoUrl: string | null
    brandPrimaryColor: string | null
    reportFooterText: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    email: string | null
    passwordHash: string | null
    fullName: string | null
    companyName: string | null
    agencyLogoUrl: string | null
    brandPrimaryColor: string | null
    reportFooterText: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    email: number
    passwordHash: number
    fullName: number
    companyName: number
    agencyLogoUrl: number
    brandPrimaryColor: number
    reportFooterText: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UserMinAggregateInputType = {
    id?: true
    email?: true
    passwordHash?: true
    fullName?: true
    companyName?: true
    agencyLogoUrl?: true
    brandPrimaryColor?: true
    reportFooterText?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    email?: true
    passwordHash?: true
    fullName?: true
    companyName?: true
    agencyLogoUrl?: true
    brandPrimaryColor?: true
    reportFooterText?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    email?: true
    passwordHash?: true
    fullName?: true
    companyName?: true
    agencyLogoUrl?: true
    brandPrimaryColor?: true
    reportFooterText?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    email: string
    passwordHash: string
    fullName: string
    companyName: string | null
    agencyLogoUrl: string | null
    brandPrimaryColor: string
    reportFooterText: string | null
    createdAt: Date
    updatedAt: Date
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    passwordHash?: boolean
    fullName?: boolean
    companyName?: boolean
    agencyLogoUrl?: boolean
    brandPrimaryColor?: boolean
    reportFooterText?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    websites?: boolean | User$websitesArgs<ExtArgs>
    audits?: boolean | User$auditsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    passwordHash?: boolean
    fullName?: boolean
    companyName?: boolean
    agencyLogoUrl?: boolean
    brandPrimaryColor?: boolean
    reportFooterText?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    passwordHash?: boolean
    fullName?: boolean
    companyName?: boolean
    agencyLogoUrl?: boolean
    brandPrimaryColor?: boolean
    reportFooterText?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    email?: boolean
    passwordHash?: boolean
    fullName?: boolean
    companyName?: boolean
    agencyLogoUrl?: boolean
    brandPrimaryColor?: boolean
    reportFooterText?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "email" | "passwordHash" | "fullName" | "companyName" | "agencyLogoUrl" | "brandPrimaryColor" | "reportFooterText" | "createdAt" | "updatedAt", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    websites?: boolean | User$websitesArgs<ExtArgs>
    audits?: boolean | User$auditsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      websites: Prisma.$WebsitePayload<ExtArgs>[]
      audits: Prisma.$AuditPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      email: string
      passwordHash: string
      fullName: string
      companyName: string | null
      agencyLogoUrl: string | null
      brandPrimaryColor: string
      reportFooterText: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    websites<T extends User$websitesArgs<ExtArgs> = {}>(args?: Subset<T, User$websitesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WebsitePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    audits<T extends User$auditsArgs<ExtArgs> = {}>(args?: Subset<T, User$auditsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly passwordHash: FieldRef<"User", 'String'>
    readonly fullName: FieldRef<"User", 'String'>
    readonly companyName: FieldRef<"User", 'String'>
    readonly agencyLogoUrl: FieldRef<"User", 'String'>
    readonly brandPrimaryColor: FieldRef<"User", 'String'>
    readonly reportFooterText: FieldRef<"User", 'String'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
    readonly updatedAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.websites
   */
  export type User$websitesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Website
     */
    select?: WebsiteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Website
     */
    omit?: WebsiteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebsiteInclude<ExtArgs> | null
    where?: WebsiteWhereInput
    orderBy?: WebsiteOrderByWithRelationInput | WebsiteOrderByWithRelationInput[]
    cursor?: WebsiteWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WebsiteScalarFieldEnum | WebsiteScalarFieldEnum[]
  }

  /**
   * User.audits
   */
  export type User$auditsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Audit
     */
    select?: AuditSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Audit
     */
    omit?: AuditOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditInclude<ExtArgs> | null
    where?: AuditWhereInput
    orderBy?: AuditOrderByWithRelationInput | AuditOrderByWithRelationInput[]
    cursor?: AuditWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AuditScalarFieldEnum | AuditScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model Website
   */

  export type AggregateWebsite = {
    _count: WebsiteCountAggregateOutputType | null
    _min: WebsiteMinAggregateOutputType | null
    _max: WebsiteMaxAggregateOutputType | null
  }

  export type WebsiteMinAggregateOutputType = {
    id: string | null
    userId: string | null
    domain: string | null
    baseUrl: string | null
    name: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type WebsiteMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    domain: string | null
    baseUrl: string | null
    name: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type WebsiteCountAggregateOutputType = {
    id: number
    userId: number
    domain: number
    baseUrl: number
    name: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type WebsiteMinAggregateInputType = {
    id?: true
    userId?: true
    domain?: true
    baseUrl?: true
    name?: true
    createdAt?: true
    updatedAt?: true
  }

  export type WebsiteMaxAggregateInputType = {
    id?: true
    userId?: true
    domain?: true
    baseUrl?: true
    name?: true
    createdAt?: true
    updatedAt?: true
  }

  export type WebsiteCountAggregateInputType = {
    id?: true
    userId?: true
    domain?: true
    baseUrl?: true
    name?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type WebsiteAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Website to aggregate.
     */
    where?: WebsiteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Websites to fetch.
     */
    orderBy?: WebsiteOrderByWithRelationInput | WebsiteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WebsiteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Websites from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Websites.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Websites
    **/
    _count?: true | WebsiteCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WebsiteMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WebsiteMaxAggregateInputType
  }

  export type GetWebsiteAggregateType<T extends WebsiteAggregateArgs> = {
        [P in keyof T & keyof AggregateWebsite]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWebsite[P]>
      : GetScalarType<T[P], AggregateWebsite[P]>
  }




  export type WebsiteGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WebsiteWhereInput
    orderBy?: WebsiteOrderByWithAggregationInput | WebsiteOrderByWithAggregationInput[]
    by: WebsiteScalarFieldEnum[] | WebsiteScalarFieldEnum
    having?: WebsiteScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WebsiteCountAggregateInputType | true
    _min?: WebsiteMinAggregateInputType
    _max?: WebsiteMaxAggregateInputType
  }

  export type WebsiteGroupByOutputType = {
    id: string
    userId: string
    domain: string
    baseUrl: string
    name: string | null
    createdAt: Date
    updatedAt: Date
    _count: WebsiteCountAggregateOutputType | null
    _min: WebsiteMinAggregateOutputType | null
    _max: WebsiteMaxAggregateOutputType | null
  }

  type GetWebsiteGroupByPayload<T extends WebsiteGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WebsiteGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WebsiteGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WebsiteGroupByOutputType[P]>
            : GetScalarType<T[P], WebsiteGroupByOutputType[P]>
        }
      >
    >


  export type WebsiteSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    domain?: boolean
    baseUrl?: boolean
    name?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    audits?: boolean | Website$auditsArgs<ExtArgs>
    auditHistories?: boolean | Website$auditHistoriesArgs<ExtArgs>
    _count?: boolean | WebsiteCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["website"]>

  export type WebsiteSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    domain?: boolean
    baseUrl?: boolean
    name?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["website"]>

  export type WebsiteSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    domain?: boolean
    baseUrl?: boolean
    name?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["website"]>

  export type WebsiteSelectScalar = {
    id?: boolean
    userId?: boolean
    domain?: boolean
    baseUrl?: boolean
    name?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type WebsiteOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "domain" | "baseUrl" | "name" | "createdAt" | "updatedAt", ExtArgs["result"]["website"]>
  export type WebsiteInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    audits?: boolean | Website$auditsArgs<ExtArgs>
    auditHistories?: boolean | Website$auditHistoriesArgs<ExtArgs>
    _count?: boolean | WebsiteCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type WebsiteIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type WebsiteIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $WebsitePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Website"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      audits: Prisma.$AuditPayload<ExtArgs>[]
      auditHistories: Prisma.$AuditHistoryPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      domain: string
      baseUrl: string
      name: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["website"]>
    composites: {}
  }

  type WebsiteGetPayload<S extends boolean | null | undefined | WebsiteDefaultArgs> = $Result.GetResult<Prisma.$WebsitePayload, S>

  type WebsiteCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WebsiteFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WebsiteCountAggregateInputType | true
    }

  export interface WebsiteDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Website'], meta: { name: 'Website' } }
    /**
     * Find zero or one Website that matches the filter.
     * @param {WebsiteFindUniqueArgs} args - Arguments to find a Website
     * @example
     * // Get one Website
     * const website = await prisma.website.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WebsiteFindUniqueArgs>(args: SelectSubset<T, WebsiteFindUniqueArgs<ExtArgs>>): Prisma__WebsiteClient<$Result.GetResult<Prisma.$WebsitePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Website that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WebsiteFindUniqueOrThrowArgs} args - Arguments to find a Website
     * @example
     * // Get one Website
     * const website = await prisma.website.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WebsiteFindUniqueOrThrowArgs>(args: SelectSubset<T, WebsiteFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WebsiteClient<$Result.GetResult<Prisma.$WebsitePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Website that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebsiteFindFirstArgs} args - Arguments to find a Website
     * @example
     * // Get one Website
     * const website = await prisma.website.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WebsiteFindFirstArgs>(args?: SelectSubset<T, WebsiteFindFirstArgs<ExtArgs>>): Prisma__WebsiteClient<$Result.GetResult<Prisma.$WebsitePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Website that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebsiteFindFirstOrThrowArgs} args - Arguments to find a Website
     * @example
     * // Get one Website
     * const website = await prisma.website.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WebsiteFindFirstOrThrowArgs>(args?: SelectSubset<T, WebsiteFindFirstOrThrowArgs<ExtArgs>>): Prisma__WebsiteClient<$Result.GetResult<Prisma.$WebsitePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Websites that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebsiteFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Websites
     * const websites = await prisma.website.findMany()
     * 
     * // Get first 10 Websites
     * const websites = await prisma.website.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const websiteWithIdOnly = await prisma.website.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WebsiteFindManyArgs>(args?: SelectSubset<T, WebsiteFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WebsitePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Website.
     * @param {WebsiteCreateArgs} args - Arguments to create a Website.
     * @example
     * // Create one Website
     * const Website = await prisma.website.create({
     *   data: {
     *     // ... data to create a Website
     *   }
     * })
     * 
     */
    create<T extends WebsiteCreateArgs>(args: SelectSubset<T, WebsiteCreateArgs<ExtArgs>>): Prisma__WebsiteClient<$Result.GetResult<Prisma.$WebsitePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Websites.
     * @param {WebsiteCreateManyArgs} args - Arguments to create many Websites.
     * @example
     * // Create many Websites
     * const website = await prisma.website.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WebsiteCreateManyArgs>(args?: SelectSubset<T, WebsiteCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Websites and returns the data saved in the database.
     * @param {WebsiteCreateManyAndReturnArgs} args - Arguments to create many Websites.
     * @example
     * // Create many Websites
     * const website = await prisma.website.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Websites and only return the `id`
     * const websiteWithIdOnly = await prisma.website.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WebsiteCreateManyAndReturnArgs>(args?: SelectSubset<T, WebsiteCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WebsitePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Website.
     * @param {WebsiteDeleteArgs} args - Arguments to delete one Website.
     * @example
     * // Delete one Website
     * const Website = await prisma.website.delete({
     *   where: {
     *     // ... filter to delete one Website
     *   }
     * })
     * 
     */
    delete<T extends WebsiteDeleteArgs>(args: SelectSubset<T, WebsiteDeleteArgs<ExtArgs>>): Prisma__WebsiteClient<$Result.GetResult<Prisma.$WebsitePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Website.
     * @param {WebsiteUpdateArgs} args - Arguments to update one Website.
     * @example
     * // Update one Website
     * const website = await prisma.website.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WebsiteUpdateArgs>(args: SelectSubset<T, WebsiteUpdateArgs<ExtArgs>>): Prisma__WebsiteClient<$Result.GetResult<Prisma.$WebsitePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Websites.
     * @param {WebsiteDeleteManyArgs} args - Arguments to filter Websites to delete.
     * @example
     * // Delete a few Websites
     * const { count } = await prisma.website.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WebsiteDeleteManyArgs>(args?: SelectSubset<T, WebsiteDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Websites.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebsiteUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Websites
     * const website = await prisma.website.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WebsiteUpdateManyArgs>(args: SelectSubset<T, WebsiteUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Websites and returns the data updated in the database.
     * @param {WebsiteUpdateManyAndReturnArgs} args - Arguments to update many Websites.
     * @example
     * // Update many Websites
     * const website = await prisma.website.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Websites and only return the `id`
     * const websiteWithIdOnly = await prisma.website.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends WebsiteUpdateManyAndReturnArgs>(args: SelectSubset<T, WebsiteUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WebsitePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Website.
     * @param {WebsiteUpsertArgs} args - Arguments to update or create a Website.
     * @example
     * // Update or create a Website
     * const website = await prisma.website.upsert({
     *   create: {
     *     // ... data to create a Website
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Website we want to update
     *   }
     * })
     */
    upsert<T extends WebsiteUpsertArgs>(args: SelectSubset<T, WebsiteUpsertArgs<ExtArgs>>): Prisma__WebsiteClient<$Result.GetResult<Prisma.$WebsitePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Websites.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebsiteCountArgs} args - Arguments to filter Websites to count.
     * @example
     * // Count the number of Websites
     * const count = await prisma.website.count({
     *   where: {
     *     // ... the filter for the Websites we want to count
     *   }
     * })
    **/
    count<T extends WebsiteCountArgs>(
      args?: Subset<T, WebsiteCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WebsiteCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Website.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebsiteAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WebsiteAggregateArgs>(args: Subset<T, WebsiteAggregateArgs>): Prisma.PrismaPromise<GetWebsiteAggregateType<T>>

    /**
     * Group by Website.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebsiteGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WebsiteGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WebsiteGroupByArgs['orderBy'] }
        : { orderBy?: WebsiteGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WebsiteGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWebsiteGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Website model
   */
  readonly fields: WebsiteFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Website.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WebsiteClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    audits<T extends Website$auditsArgs<ExtArgs> = {}>(args?: Subset<T, Website$auditsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    auditHistories<T extends Website$auditHistoriesArgs<ExtArgs> = {}>(args?: Subset<T, Website$auditHistoriesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditHistoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Website model
   */
  interface WebsiteFieldRefs {
    readonly id: FieldRef<"Website", 'String'>
    readonly userId: FieldRef<"Website", 'String'>
    readonly domain: FieldRef<"Website", 'String'>
    readonly baseUrl: FieldRef<"Website", 'String'>
    readonly name: FieldRef<"Website", 'String'>
    readonly createdAt: FieldRef<"Website", 'DateTime'>
    readonly updatedAt: FieldRef<"Website", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Website findUnique
   */
  export type WebsiteFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Website
     */
    select?: WebsiteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Website
     */
    omit?: WebsiteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebsiteInclude<ExtArgs> | null
    /**
     * Filter, which Website to fetch.
     */
    where: WebsiteWhereUniqueInput
  }

  /**
   * Website findUniqueOrThrow
   */
  export type WebsiteFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Website
     */
    select?: WebsiteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Website
     */
    omit?: WebsiteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebsiteInclude<ExtArgs> | null
    /**
     * Filter, which Website to fetch.
     */
    where: WebsiteWhereUniqueInput
  }

  /**
   * Website findFirst
   */
  export type WebsiteFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Website
     */
    select?: WebsiteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Website
     */
    omit?: WebsiteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebsiteInclude<ExtArgs> | null
    /**
     * Filter, which Website to fetch.
     */
    where?: WebsiteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Websites to fetch.
     */
    orderBy?: WebsiteOrderByWithRelationInput | WebsiteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Websites.
     */
    cursor?: WebsiteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Websites from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Websites.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Websites.
     */
    distinct?: WebsiteScalarFieldEnum | WebsiteScalarFieldEnum[]
  }

  /**
   * Website findFirstOrThrow
   */
  export type WebsiteFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Website
     */
    select?: WebsiteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Website
     */
    omit?: WebsiteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebsiteInclude<ExtArgs> | null
    /**
     * Filter, which Website to fetch.
     */
    where?: WebsiteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Websites to fetch.
     */
    orderBy?: WebsiteOrderByWithRelationInput | WebsiteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Websites.
     */
    cursor?: WebsiteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Websites from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Websites.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Websites.
     */
    distinct?: WebsiteScalarFieldEnum | WebsiteScalarFieldEnum[]
  }

  /**
   * Website findMany
   */
  export type WebsiteFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Website
     */
    select?: WebsiteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Website
     */
    omit?: WebsiteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebsiteInclude<ExtArgs> | null
    /**
     * Filter, which Websites to fetch.
     */
    where?: WebsiteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Websites to fetch.
     */
    orderBy?: WebsiteOrderByWithRelationInput | WebsiteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Websites.
     */
    cursor?: WebsiteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Websites from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Websites.
     */
    skip?: number
    distinct?: WebsiteScalarFieldEnum | WebsiteScalarFieldEnum[]
  }

  /**
   * Website create
   */
  export type WebsiteCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Website
     */
    select?: WebsiteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Website
     */
    omit?: WebsiteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebsiteInclude<ExtArgs> | null
    /**
     * The data needed to create a Website.
     */
    data: XOR<WebsiteCreateInput, WebsiteUncheckedCreateInput>
  }

  /**
   * Website createMany
   */
  export type WebsiteCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Websites.
     */
    data: WebsiteCreateManyInput | WebsiteCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Website createManyAndReturn
   */
  export type WebsiteCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Website
     */
    select?: WebsiteSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Website
     */
    omit?: WebsiteOmit<ExtArgs> | null
    /**
     * The data used to create many Websites.
     */
    data: WebsiteCreateManyInput | WebsiteCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebsiteIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Website update
   */
  export type WebsiteUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Website
     */
    select?: WebsiteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Website
     */
    omit?: WebsiteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebsiteInclude<ExtArgs> | null
    /**
     * The data needed to update a Website.
     */
    data: XOR<WebsiteUpdateInput, WebsiteUncheckedUpdateInput>
    /**
     * Choose, which Website to update.
     */
    where: WebsiteWhereUniqueInput
  }

  /**
   * Website updateMany
   */
  export type WebsiteUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Websites.
     */
    data: XOR<WebsiteUpdateManyMutationInput, WebsiteUncheckedUpdateManyInput>
    /**
     * Filter which Websites to update
     */
    where?: WebsiteWhereInput
    /**
     * Limit how many Websites to update.
     */
    limit?: number
  }

  /**
   * Website updateManyAndReturn
   */
  export type WebsiteUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Website
     */
    select?: WebsiteSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Website
     */
    omit?: WebsiteOmit<ExtArgs> | null
    /**
     * The data used to update Websites.
     */
    data: XOR<WebsiteUpdateManyMutationInput, WebsiteUncheckedUpdateManyInput>
    /**
     * Filter which Websites to update
     */
    where?: WebsiteWhereInput
    /**
     * Limit how many Websites to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebsiteIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Website upsert
   */
  export type WebsiteUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Website
     */
    select?: WebsiteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Website
     */
    omit?: WebsiteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebsiteInclude<ExtArgs> | null
    /**
     * The filter to search for the Website to update in case it exists.
     */
    where: WebsiteWhereUniqueInput
    /**
     * In case the Website found by the `where` argument doesn't exist, create a new Website with this data.
     */
    create: XOR<WebsiteCreateInput, WebsiteUncheckedCreateInput>
    /**
     * In case the Website was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WebsiteUpdateInput, WebsiteUncheckedUpdateInput>
  }

  /**
   * Website delete
   */
  export type WebsiteDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Website
     */
    select?: WebsiteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Website
     */
    omit?: WebsiteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebsiteInclude<ExtArgs> | null
    /**
     * Filter which Website to delete.
     */
    where: WebsiteWhereUniqueInput
  }

  /**
   * Website deleteMany
   */
  export type WebsiteDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Websites to delete
     */
    where?: WebsiteWhereInput
    /**
     * Limit how many Websites to delete.
     */
    limit?: number
  }

  /**
   * Website.audits
   */
  export type Website$auditsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Audit
     */
    select?: AuditSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Audit
     */
    omit?: AuditOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditInclude<ExtArgs> | null
    where?: AuditWhereInput
    orderBy?: AuditOrderByWithRelationInput | AuditOrderByWithRelationInput[]
    cursor?: AuditWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AuditScalarFieldEnum | AuditScalarFieldEnum[]
  }

  /**
   * Website.auditHistories
   */
  export type Website$auditHistoriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditHistory
     */
    select?: AuditHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditHistory
     */
    omit?: AuditHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditHistoryInclude<ExtArgs> | null
    where?: AuditHistoryWhereInput
    orderBy?: AuditHistoryOrderByWithRelationInput | AuditHistoryOrderByWithRelationInput[]
    cursor?: AuditHistoryWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AuditHistoryScalarFieldEnum | AuditHistoryScalarFieldEnum[]
  }

  /**
   * Website without action
   */
  export type WebsiteDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Website
     */
    select?: WebsiteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Website
     */
    omit?: WebsiteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebsiteInclude<ExtArgs> | null
  }


  /**
   * Model Audit
   */

  export type AggregateAudit = {
    _count: AuditCountAggregateOutputType | null
    _avg: AuditAvgAggregateOutputType | null
    _sum: AuditSumAggregateOutputType | null
    _min: AuditMinAggregateOutputType | null
    _max: AuditMaxAggregateOutputType | null
  }

  export type AuditAvgAggregateOutputType = {
    progress: number | null
    maxPages: number | null
    maxDepth: number | null
    pagesDiscovered: number | null
    pagesCrawled: number | null
    crawlDurationMs: number | null
    overallScore: number | null
    seoScore: number | null
    performanceScore: number | null
    technicalSeoScore: number | null
    accessibilityScore: number | null
    linkHealthScore: number | null
    criticalIssuesCount: number | null
    highIssuesCount: number | null
    mediumIssuesCount: number | null
    lowIssuesCount: number | null
  }

  export type AuditSumAggregateOutputType = {
    progress: number | null
    maxPages: number | null
    maxDepth: number | null
    pagesDiscovered: number | null
    pagesCrawled: number | null
    crawlDurationMs: number | null
    overallScore: number | null
    seoScore: number | null
    performanceScore: number | null
    technicalSeoScore: number | null
    accessibilityScore: number | null
    linkHealthScore: number | null
    criticalIssuesCount: number | null
    highIssuesCount: number | null
    mediumIssuesCount: number | null
    lowIssuesCount: number | null
  }

  export type AuditMinAggregateOutputType = {
    id: string | null
    userId: string | null
    websiteId: string | null
    targetUrl: string | null
    status: $Enums.AuditStatus | null
    progress: number | null
    currentStage: string | null
    errorMessage: string | null
    maxPages: number | null
    maxDepth: number | null
    pagesDiscovered: number | null
    pagesCrawled: number | null
    crawlDurationMs: number | null
    overallScore: number | null
    seoScore: number | null
    performanceScore: number | null
    technicalSeoScore: number | null
    accessibilityScore: number | null
    linkHealthScore: number | null
    criticalIssuesCount: number | null
    highIssuesCount: number | null
    mediumIssuesCount: number | null
    lowIssuesCount: number | null
    startedAt: Date | null
    completedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AuditMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    websiteId: string | null
    targetUrl: string | null
    status: $Enums.AuditStatus | null
    progress: number | null
    currentStage: string | null
    errorMessage: string | null
    maxPages: number | null
    maxDepth: number | null
    pagesDiscovered: number | null
    pagesCrawled: number | null
    crawlDurationMs: number | null
    overallScore: number | null
    seoScore: number | null
    performanceScore: number | null
    technicalSeoScore: number | null
    accessibilityScore: number | null
    linkHealthScore: number | null
    criticalIssuesCount: number | null
    highIssuesCount: number | null
    mediumIssuesCount: number | null
    lowIssuesCount: number | null
    startedAt: Date | null
    completedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AuditCountAggregateOutputType = {
    id: number
    userId: number
    websiteId: number
    targetUrl: number
    status: number
    progress: number
    currentStage: number
    errorMessage: number
    maxPages: number
    maxDepth: number
    pagesDiscovered: number
    pagesCrawled: number
    crawlDurationMs: number
    overallScore: number
    seoScore: number
    performanceScore: number
    technicalSeoScore: number
    accessibilityScore: number
    linkHealthScore: number
    criticalIssuesCount: number
    highIssuesCount: number
    mediumIssuesCount: number
    lowIssuesCount: number
    startedAt: number
    completedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type AuditAvgAggregateInputType = {
    progress?: true
    maxPages?: true
    maxDepth?: true
    pagesDiscovered?: true
    pagesCrawled?: true
    crawlDurationMs?: true
    overallScore?: true
    seoScore?: true
    performanceScore?: true
    technicalSeoScore?: true
    accessibilityScore?: true
    linkHealthScore?: true
    criticalIssuesCount?: true
    highIssuesCount?: true
    mediumIssuesCount?: true
    lowIssuesCount?: true
  }

  export type AuditSumAggregateInputType = {
    progress?: true
    maxPages?: true
    maxDepth?: true
    pagesDiscovered?: true
    pagesCrawled?: true
    crawlDurationMs?: true
    overallScore?: true
    seoScore?: true
    performanceScore?: true
    technicalSeoScore?: true
    accessibilityScore?: true
    linkHealthScore?: true
    criticalIssuesCount?: true
    highIssuesCount?: true
    mediumIssuesCount?: true
    lowIssuesCount?: true
  }

  export type AuditMinAggregateInputType = {
    id?: true
    userId?: true
    websiteId?: true
    targetUrl?: true
    status?: true
    progress?: true
    currentStage?: true
    errorMessage?: true
    maxPages?: true
    maxDepth?: true
    pagesDiscovered?: true
    pagesCrawled?: true
    crawlDurationMs?: true
    overallScore?: true
    seoScore?: true
    performanceScore?: true
    technicalSeoScore?: true
    accessibilityScore?: true
    linkHealthScore?: true
    criticalIssuesCount?: true
    highIssuesCount?: true
    mediumIssuesCount?: true
    lowIssuesCount?: true
    startedAt?: true
    completedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AuditMaxAggregateInputType = {
    id?: true
    userId?: true
    websiteId?: true
    targetUrl?: true
    status?: true
    progress?: true
    currentStage?: true
    errorMessage?: true
    maxPages?: true
    maxDepth?: true
    pagesDiscovered?: true
    pagesCrawled?: true
    crawlDurationMs?: true
    overallScore?: true
    seoScore?: true
    performanceScore?: true
    technicalSeoScore?: true
    accessibilityScore?: true
    linkHealthScore?: true
    criticalIssuesCount?: true
    highIssuesCount?: true
    mediumIssuesCount?: true
    lowIssuesCount?: true
    startedAt?: true
    completedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AuditCountAggregateInputType = {
    id?: true
    userId?: true
    websiteId?: true
    targetUrl?: true
    status?: true
    progress?: true
    currentStage?: true
    errorMessage?: true
    maxPages?: true
    maxDepth?: true
    pagesDiscovered?: true
    pagesCrawled?: true
    crawlDurationMs?: true
    overallScore?: true
    seoScore?: true
    performanceScore?: true
    technicalSeoScore?: true
    accessibilityScore?: true
    linkHealthScore?: true
    criticalIssuesCount?: true
    highIssuesCount?: true
    mediumIssuesCount?: true
    lowIssuesCount?: true
    startedAt?: true
    completedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type AuditAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Audit to aggregate.
     */
    where?: AuditWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Audits to fetch.
     */
    orderBy?: AuditOrderByWithRelationInput | AuditOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AuditWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Audits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Audits.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Audits
    **/
    _count?: true | AuditCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AuditAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AuditSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AuditMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AuditMaxAggregateInputType
  }

  export type GetAuditAggregateType<T extends AuditAggregateArgs> = {
        [P in keyof T & keyof AggregateAudit]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAudit[P]>
      : GetScalarType<T[P], AggregateAudit[P]>
  }




  export type AuditGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AuditWhereInput
    orderBy?: AuditOrderByWithAggregationInput | AuditOrderByWithAggregationInput[]
    by: AuditScalarFieldEnum[] | AuditScalarFieldEnum
    having?: AuditScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AuditCountAggregateInputType | true
    _avg?: AuditAvgAggregateInputType
    _sum?: AuditSumAggregateInputType
    _min?: AuditMinAggregateInputType
    _max?: AuditMaxAggregateInputType
  }

  export type AuditGroupByOutputType = {
    id: string
    userId: string
    websiteId: string
    targetUrl: string
    status: $Enums.AuditStatus
    progress: number
    currentStage: string
    errorMessage: string | null
    maxPages: number
    maxDepth: number
    pagesDiscovered: number
    pagesCrawled: number
    crawlDurationMs: number | null
    overallScore: number | null
    seoScore: number | null
    performanceScore: number | null
    technicalSeoScore: number | null
    accessibilityScore: number | null
    linkHealthScore: number | null
    criticalIssuesCount: number
    highIssuesCount: number
    mediumIssuesCount: number
    lowIssuesCount: number
    startedAt: Date | null
    completedAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: AuditCountAggregateOutputType | null
    _avg: AuditAvgAggregateOutputType | null
    _sum: AuditSumAggregateOutputType | null
    _min: AuditMinAggregateOutputType | null
    _max: AuditMaxAggregateOutputType | null
  }

  type GetAuditGroupByPayload<T extends AuditGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AuditGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AuditGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AuditGroupByOutputType[P]>
            : GetScalarType<T[P], AuditGroupByOutputType[P]>
        }
      >
    >


  export type AuditSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    websiteId?: boolean
    targetUrl?: boolean
    status?: boolean
    progress?: boolean
    currentStage?: boolean
    errorMessage?: boolean
    maxPages?: boolean
    maxDepth?: boolean
    pagesDiscovered?: boolean
    pagesCrawled?: boolean
    crawlDurationMs?: boolean
    overallScore?: boolean
    seoScore?: boolean
    performanceScore?: boolean
    technicalSeoScore?: boolean
    accessibilityScore?: boolean
    linkHealthScore?: boolean
    criticalIssuesCount?: boolean
    highIssuesCount?: boolean
    mediumIssuesCount?: boolean
    lowIssuesCount?: boolean
    startedAt?: boolean
    completedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    website?: boolean | WebsiteDefaultArgs<ExtArgs>
    crawledPages?: boolean | Audit$crawledPagesArgs<ExtArgs>
    seoIssues?: boolean | Audit$seoIssuesArgs<ExtArgs>
    brokenLinks?: boolean | Audit$brokenLinksArgs<ExtArgs>
    performanceResults?: boolean | Audit$performanceResultsArgs<ExtArgs>
    technicalSeoResults?: boolean | Audit$technicalSeoResultsArgs<ExtArgs>
    accessibilityIssues?: boolean | Audit$accessibilityIssuesArgs<ExtArgs>
    auditHistory?: boolean | Audit$auditHistoryArgs<ExtArgs>
    report?: boolean | Audit$reportArgs<ExtArgs>
    _count?: boolean | AuditCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["audit"]>

  export type AuditSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    websiteId?: boolean
    targetUrl?: boolean
    status?: boolean
    progress?: boolean
    currentStage?: boolean
    errorMessage?: boolean
    maxPages?: boolean
    maxDepth?: boolean
    pagesDiscovered?: boolean
    pagesCrawled?: boolean
    crawlDurationMs?: boolean
    overallScore?: boolean
    seoScore?: boolean
    performanceScore?: boolean
    technicalSeoScore?: boolean
    accessibilityScore?: boolean
    linkHealthScore?: boolean
    criticalIssuesCount?: boolean
    highIssuesCount?: boolean
    mediumIssuesCount?: boolean
    lowIssuesCount?: boolean
    startedAt?: boolean
    completedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    website?: boolean | WebsiteDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["audit"]>

  export type AuditSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    websiteId?: boolean
    targetUrl?: boolean
    status?: boolean
    progress?: boolean
    currentStage?: boolean
    errorMessage?: boolean
    maxPages?: boolean
    maxDepth?: boolean
    pagesDiscovered?: boolean
    pagesCrawled?: boolean
    crawlDurationMs?: boolean
    overallScore?: boolean
    seoScore?: boolean
    performanceScore?: boolean
    technicalSeoScore?: boolean
    accessibilityScore?: boolean
    linkHealthScore?: boolean
    criticalIssuesCount?: boolean
    highIssuesCount?: boolean
    mediumIssuesCount?: boolean
    lowIssuesCount?: boolean
    startedAt?: boolean
    completedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    website?: boolean | WebsiteDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["audit"]>

  export type AuditSelectScalar = {
    id?: boolean
    userId?: boolean
    websiteId?: boolean
    targetUrl?: boolean
    status?: boolean
    progress?: boolean
    currentStage?: boolean
    errorMessage?: boolean
    maxPages?: boolean
    maxDepth?: boolean
    pagesDiscovered?: boolean
    pagesCrawled?: boolean
    crawlDurationMs?: boolean
    overallScore?: boolean
    seoScore?: boolean
    performanceScore?: boolean
    technicalSeoScore?: boolean
    accessibilityScore?: boolean
    linkHealthScore?: boolean
    criticalIssuesCount?: boolean
    highIssuesCount?: boolean
    mediumIssuesCount?: boolean
    lowIssuesCount?: boolean
    startedAt?: boolean
    completedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type AuditOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "websiteId" | "targetUrl" | "status" | "progress" | "currentStage" | "errorMessage" | "maxPages" | "maxDepth" | "pagesDiscovered" | "pagesCrawled" | "crawlDurationMs" | "overallScore" | "seoScore" | "performanceScore" | "technicalSeoScore" | "accessibilityScore" | "linkHealthScore" | "criticalIssuesCount" | "highIssuesCount" | "mediumIssuesCount" | "lowIssuesCount" | "startedAt" | "completedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["audit"]>
  export type AuditInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    website?: boolean | WebsiteDefaultArgs<ExtArgs>
    crawledPages?: boolean | Audit$crawledPagesArgs<ExtArgs>
    seoIssues?: boolean | Audit$seoIssuesArgs<ExtArgs>
    brokenLinks?: boolean | Audit$brokenLinksArgs<ExtArgs>
    performanceResults?: boolean | Audit$performanceResultsArgs<ExtArgs>
    technicalSeoResults?: boolean | Audit$technicalSeoResultsArgs<ExtArgs>
    accessibilityIssues?: boolean | Audit$accessibilityIssuesArgs<ExtArgs>
    auditHistory?: boolean | Audit$auditHistoryArgs<ExtArgs>
    report?: boolean | Audit$reportArgs<ExtArgs>
    _count?: boolean | AuditCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type AuditIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    website?: boolean | WebsiteDefaultArgs<ExtArgs>
  }
  export type AuditIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    website?: boolean | WebsiteDefaultArgs<ExtArgs>
  }

  export type $AuditPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Audit"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      website: Prisma.$WebsitePayload<ExtArgs>
      crawledPages: Prisma.$CrawledPagePayload<ExtArgs>[]
      seoIssues: Prisma.$SEOIssuePayload<ExtArgs>[]
      brokenLinks: Prisma.$BrokenLinkPayload<ExtArgs>[]
      performanceResults: Prisma.$PerformanceResultPayload<ExtArgs>[]
      technicalSeoResults: Prisma.$TechnicalSEOResultPayload<ExtArgs>[]
      accessibilityIssues: Prisma.$AccessibilityIssuePayload<ExtArgs>[]
      auditHistory: Prisma.$AuditHistoryPayload<ExtArgs> | null
      report: Prisma.$ReportPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      websiteId: string
      targetUrl: string
      status: $Enums.AuditStatus
      progress: number
      currentStage: string
      errorMessage: string | null
      maxPages: number
      maxDepth: number
      pagesDiscovered: number
      pagesCrawled: number
      crawlDurationMs: number | null
      overallScore: number | null
      seoScore: number | null
      performanceScore: number | null
      technicalSeoScore: number | null
      accessibilityScore: number | null
      linkHealthScore: number | null
      criticalIssuesCount: number
      highIssuesCount: number
      mediumIssuesCount: number
      lowIssuesCount: number
      startedAt: Date | null
      completedAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["audit"]>
    composites: {}
  }

  type AuditGetPayload<S extends boolean | null | undefined | AuditDefaultArgs> = $Result.GetResult<Prisma.$AuditPayload, S>

  type AuditCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AuditFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AuditCountAggregateInputType | true
    }

  export interface AuditDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Audit'], meta: { name: 'Audit' } }
    /**
     * Find zero or one Audit that matches the filter.
     * @param {AuditFindUniqueArgs} args - Arguments to find a Audit
     * @example
     * // Get one Audit
     * const audit = await prisma.audit.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AuditFindUniqueArgs>(args: SelectSubset<T, AuditFindUniqueArgs<ExtArgs>>): Prisma__AuditClient<$Result.GetResult<Prisma.$AuditPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Audit that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AuditFindUniqueOrThrowArgs} args - Arguments to find a Audit
     * @example
     * // Get one Audit
     * const audit = await prisma.audit.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AuditFindUniqueOrThrowArgs>(args: SelectSubset<T, AuditFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AuditClient<$Result.GetResult<Prisma.$AuditPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Audit that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditFindFirstArgs} args - Arguments to find a Audit
     * @example
     * // Get one Audit
     * const audit = await prisma.audit.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AuditFindFirstArgs>(args?: SelectSubset<T, AuditFindFirstArgs<ExtArgs>>): Prisma__AuditClient<$Result.GetResult<Prisma.$AuditPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Audit that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditFindFirstOrThrowArgs} args - Arguments to find a Audit
     * @example
     * // Get one Audit
     * const audit = await prisma.audit.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AuditFindFirstOrThrowArgs>(args?: SelectSubset<T, AuditFindFirstOrThrowArgs<ExtArgs>>): Prisma__AuditClient<$Result.GetResult<Prisma.$AuditPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Audits that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Audits
     * const audits = await prisma.audit.findMany()
     * 
     * // Get first 10 Audits
     * const audits = await prisma.audit.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const auditWithIdOnly = await prisma.audit.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AuditFindManyArgs>(args?: SelectSubset<T, AuditFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Audit.
     * @param {AuditCreateArgs} args - Arguments to create a Audit.
     * @example
     * // Create one Audit
     * const Audit = await prisma.audit.create({
     *   data: {
     *     // ... data to create a Audit
     *   }
     * })
     * 
     */
    create<T extends AuditCreateArgs>(args: SelectSubset<T, AuditCreateArgs<ExtArgs>>): Prisma__AuditClient<$Result.GetResult<Prisma.$AuditPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Audits.
     * @param {AuditCreateManyArgs} args - Arguments to create many Audits.
     * @example
     * // Create many Audits
     * const audit = await prisma.audit.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AuditCreateManyArgs>(args?: SelectSubset<T, AuditCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Audits and returns the data saved in the database.
     * @param {AuditCreateManyAndReturnArgs} args - Arguments to create many Audits.
     * @example
     * // Create many Audits
     * const audit = await prisma.audit.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Audits and only return the `id`
     * const auditWithIdOnly = await prisma.audit.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AuditCreateManyAndReturnArgs>(args?: SelectSubset<T, AuditCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Audit.
     * @param {AuditDeleteArgs} args - Arguments to delete one Audit.
     * @example
     * // Delete one Audit
     * const Audit = await prisma.audit.delete({
     *   where: {
     *     // ... filter to delete one Audit
     *   }
     * })
     * 
     */
    delete<T extends AuditDeleteArgs>(args: SelectSubset<T, AuditDeleteArgs<ExtArgs>>): Prisma__AuditClient<$Result.GetResult<Prisma.$AuditPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Audit.
     * @param {AuditUpdateArgs} args - Arguments to update one Audit.
     * @example
     * // Update one Audit
     * const audit = await prisma.audit.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AuditUpdateArgs>(args: SelectSubset<T, AuditUpdateArgs<ExtArgs>>): Prisma__AuditClient<$Result.GetResult<Prisma.$AuditPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Audits.
     * @param {AuditDeleteManyArgs} args - Arguments to filter Audits to delete.
     * @example
     * // Delete a few Audits
     * const { count } = await prisma.audit.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AuditDeleteManyArgs>(args?: SelectSubset<T, AuditDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Audits.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Audits
     * const audit = await prisma.audit.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AuditUpdateManyArgs>(args: SelectSubset<T, AuditUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Audits and returns the data updated in the database.
     * @param {AuditUpdateManyAndReturnArgs} args - Arguments to update many Audits.
     * @example
     * // Update many Audits
     * const audit = await prisma.audit.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Audits and only return the `id`
     * const auditWithIdOnly = await prisma.audit.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AuditUpdateManyAndReturnArgs>(args: SelectSubset<T, AuditUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Audit.
     * @param {AuditUpsertArgs} args - Arguments to update or create a Audit.
     * @example
     * // Update or create a Audit
     * const audit = await prisma.audit.upsert({
     *   create: {
     *     // ... data to create a Audit
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Audit we want to update
     *   }
     * })
     */
    upsert<T extends AuditUpsertArgs>(args: SelectSubset<T, AuditUpsertArgs<ExtArgs>>): Prisma__AuditClient<$Result.GetResult<Prisma.$AuditPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Audits.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditCountArgs} args - Arguments to filter Audits to count.
     * @example
     * // Count the number of Audits
     * const count = await prisma.audit.count({
     *   where: {
     *     // ... the filter for the Audits we want to count
     *   }
     * })
    **/
    count<T extends AuditCountArgs>(
      args?: Subset<T, AuditCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AuditCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Audit.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AuditAggregateArgs>(args: Subset<T, AuditAggregateArgs>): Prisma.PrismaPromise<GetAuditAggregateType<T>>

    /**
     * Group by Audit.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AuditGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AuditGroupByArgs['orderBy'] }
        : { orderBy?: AuditGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AuditGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAuditGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Audit model
   */
  readonly fields: AuditFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Audit.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AuditClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    website<T extends WebsiteDefaultArgs<ExtArgs> = {}>(args?: Subset<T, WebsiteDefaultArgs<ExtArgs>>): Prisma__WebsiteClient<$Result.GetResult<Prisma.$WebsitePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    crawledPages<T extends Audit$crawledPagesArgs<ExtArgs> = {}>(args?: Subset<T, Audit$crawledPagesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CrawledPagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    seoIssues<T extends Audit$seoIssuesArgs<ExtArgs> = {}>(args?: Subset<T, Audit$seoIssuesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SEOIssuePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    brokenLinks<T extends Audit$brokenLinksArgs<ExtArgs> = {}>(args?: Subset<T, Audit$brokenLinksArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BrokenLinkPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    performanceResults<T extends Audit$performanceResultsArgs<ExtArgs> = {}>(args?: Subset<T, Audit$performanceResultsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PerformanceResultPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    technicalSeoResults<T extends Audit$technicalSeoResultsArgs<ExtArgs> = {}>(args?: Subset<T, Audit$technicalSeoResultsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TechnicalSEOResultPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    accessibilityIssues<T extends Audit$accessibilityIssuesArgs<ExtArgs> = {}>(args?: Subset<T, Audit$accessibilityIssuesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AccessibilityIssuePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    auditHistory<T extends Audit$auditHistoryArgs<ExtArgs> = {}>(args?: Subset<T, Audit$auditHistoryArgs<ExtArgs>>): Prisma__AuditHistoryClient<$Result.GetResult<Prisma.$AuditHistoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    report<T extends Audit$reportArgs<ExtArgs> = {}>(args?: Subset<T, Audit$reportArgs<ExtArgs>>): Prisma__ReportClient<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Audit model
   */
  interface AuditFieldRefs {
    readonly id: FieldRef<"Audit", 'String'>
    readonly userId: FieldRef<"Audit", 'String'>
    readonly websiteId: FieldRef<"Audit", 'String'>
    readonly targetUrl: FieldRef<"Audit", 'String'>
    readonly status: FieldRef<"Audit", 'AuditStatus'>
    readonly progress: FieldRef<"Audit", 'Int'>
    readonly currentStage: FieldRef<"Audit", 'String'>
    readonly errorMessage: FieldRef<"Audit", 'String'>
    readonly maxPages: FieldRef<"Audit", 'Int'>
    readonly maxDepth: FieldRef<"Audit", 'Int'>
    readonly pagesDiscovered: FieldRef<"Audit", 'Int'>
    readonly pagesCrawled: FieldRef<"Audit", 'Int'>
    readonly crawlDurationMs: FieldRef<"Audit", 'Int'>
    readonly overallScore: FieldRef<"Audit", 'Float'>
    readonly seoScore: FieldRef<"Audit", 'Float'>
    readonly performanceScore: FieldRef<"Audit", 'Float'>
    readonly technicalSeoScore: FieldRef<"Audit", 'Float'>
    readonly accessibilityScore: FieldRef<"Audit", 'Float'>
    readonly linkHealthScore: FieldRef<"Audit", 'Float'>
    readonly criticalIssuesCount: FieldRef<"Audit", 'Int'>
    readonly highIssuesCount: FieldRef<"Audit", 'Int'>
    readonly mediumIssuesCount: FieldRef<"Audit", 'Int'>
    readonly lowIssuesCount: FieldRef<"Audit", 'Int'>
    readonly startedAt: FieldRef<"Audit", 'DateTime'>
    readonly completedAt: FieldRef<"Audit", 'DateTime'>
    readonly createdAt: FieldRef<"Audit", 'DateTime'>
    readonly updatedAt: FieldRef<"Audit", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Audit findUnique
   */
  export type AuditFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Audit
     */
    select?: AuditSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Audit
     */
    omit?: AuditOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditInclude<ExtArgs> | null
    /**
     * Filter, which Audit to fetch.
     */
    where: AuditWhereUniqueInput
  }

  /**
   * Audit findUniqueOrThrow
   */
  export type AuditFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Audit
     */
    select?: AuditSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Audit
     */
    omit?: AuditOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditInclude<ExtArgs> | null
    /**
     * Filter, which Audit to fetch.
     */
    where: AuditWhereUniqueInput
  }

  /**
   * Audit findFirst
   */
  export type AuditFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Audit
     */
    select?: AuditSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Audit
     */
    omit?: AuditOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditInclude<ExtArgs> | null
    /**
     * Filter, which Audit to fetch.
     */
    where?: AuditWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Audits to fetch.
     */
    orderBy?: AuditOrderByWithRelationInput | AuditOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Audits.
     */
    cursor?: AuditWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Audits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Audits.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Audits.
     */
    distinct?: AuditScalarFieldEnum | AuditScalarFieldEnum[]
  }

  /**
   * Audit findFirstOrThrow
   */
  export type AuditFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Audit
     */
    select?: AuditSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Audit
     */
    omit?: AuditOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditInclude<ExtArgs> | null
    /**
     * Filter, which Audit to fetch.
     */
    where?: AuditWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Audits to fetch.
     */
    orderBy?: AuditOrderByWithRelationInput | AuditOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Audits.
     */
    cursor?: AuditWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Audits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Audits.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Audits.
     */
    distinct?: AuditScalarFieldEnum | AuditScalarFieldEnum[]
  }

  /**
   * Audit findMany
   */
  export type AuditFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Audit
     */
    select?: AuditSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Audit
     */
    omit?: AuditOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditInclude<ExtArgs> | null
    /**
     * Filter, which Audits to fetch.
     */
    where?: AuditWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Audits to fetch.
     */
    orderBy?: AuditOrderByWithRelationInput | AuditOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Audits.
     */
    cursor?: AuditWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Audits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Audits.
     */
    skip?: number
    distinct?: AuditScalarFieldEnum | AuditScalarFieldEnum[]
  }

  /**
   * Audit create
   */
  export type AuditCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Audit
     */
    select?: AuditSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Audit
     */
    omit?: AuditOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditInclude<ExtArgs> | null
    /**
     * The data needed to create a Audit.
     */
    data: XOR<AuditCreateInput, AuditUncheckedCreateInput>
  }

  /**
   * Audit createMany
   */
  export type AuditCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Audits.
     */
    data: AuditCreateManyInput | AuditCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Audit createManyAndReturn
   */
  export type AuditCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Audit
     */
    select?: AuditSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Audit
     */
    omit?: AuditOmit<ExtArgs> | null
    /**
     * The data used to create many Audits.
     */
    data: AuditCreateManyInput | AuditCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Audit update
   */
  export type AuditUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Audit
     */
    select?: AuditSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Audit
     */
    omit?: AuditOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditInclude<ExtArgs> | null
    /**
     * The data needed to update a Audit.
     */
    data: XOR<AuditUpdateInput, AuditUncheckedUpdateInput>
    /**
     * Choose, which Audit to update.
     */
    where: AuditWhereUniqueInput
  }

  /**
   * Audit updateMany
   */
  export type AuditUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Audits.
     */
    data: XOR<AuditUpdateManyMutationInput, AuditUncheckedUpdateManyInput>
    /**
     * Filter which Audits to update
     */
    where?: AuditWhereInput
    /**
     * Limit how many Audits to update.
     */
    limit?: number
  }

  /**
   * Audit updateManyAndReturn
   */
  export type AuditUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Audit
     */
    select?: AuditSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Audit
     */
    omit?: AuditOmit<ExtArgs> | null
    /**
     * The data used to update Audits.
     */
    data: XOR<AuditUpdateManyMutationInput, AuditUncheckedUpdateManyInput>
    /**
     * Filter which Audits to update
     */
    where?: AuditWhereInput
    /**
     * Limit how many Audits to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Audit upsert
   */
  export type AuditUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Audit
     */
    select?: AuditSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Audit
     */
    omit?: AuditOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditInclude<ExtArgs> | null
    /**
     * The filter to search for the Audit to update in case it exists.
     */
    where: AuditWhereUniqueInput
    /**
     * In case the Audit found by the `where` argument doesn't exist, create a new Audit with this data.
     */
    create: XOR<AuditCreateInput, AuditUncheckedCreateInput>
    /**
     * In case the Audit was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AuditUpdateInput, AuditUncheckedUpdateInput>
  }

  /**
   * Audit delete
   */
  export type AuditDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Audit
     */
    select?: AuditSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Audit
     */
    omit?: AuditOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditInclude<ExtArgs> | null
    /**
     * Filter which Audit to delete.
     */
    where: AuditWhereUniqueInput
  }

  /**
   * Audit deleteMany
   */
  export type AuditDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Audits to delete
     */
    where?: AuditWhereInput
    /**
     * Limit how many Audits to delete.
     */
    limit?: number
  }

  /**
   * Audit.crawledPages
   */
  export type Audit$crawledPagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrawledPage
     */
    select?: CrawledPageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CrawledPage
     */
    omit?: CrawledPageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrawledPageInclude<ExtArgs> | null
    where?: CrawledPageWhereInput
    orderBy?: CrawledPageOrderByWithRelationInput | CrawledPageOrderByWithRelationInput[]
    cursor?: CrawledPageWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CrawledPageScalarFieldEnum | CrawledPageScalarFieldEnum[]
  }

  /**
   * Audit.seoIssues
   */
  export type Audit$seoIssuesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SEOIssue
     */
    select?: SEOIssueSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SEOIssue
     */
    omit?: SEOIssueOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SEOIssueInclude<ExtArgs> | null
    where?: SEOIssueWhereInput
    orderBy?: SEOIssueOrderByWithRelationInput | SEOIssueOrderByWithRelationInput[]
    cursor?: SEOIssueWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SEOIssueScalarFieldEnum | SEOIssueScalarFieldEnum[]
  }

  /**
   * Audit.brokenLinks
   */
  export type Audit$brokenLinksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BrokenLink
     */
    select?: BrokenLinkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BrokenLink
     */
    omit?: BrokenLinkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BrokenLinkInclude<ExtArgs> | null
    where?: BrokenLinkWhereInput
    orderBy?: BrokenLinkOrderByWithRelationInput | BrokenLinkOrderByWithRelationInput[]
    cursor?: BrokenLinkWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BrokenLinkScalarFieldEnum | BrokenLinkScalarFieldEnum[]
  }

  /**
   * Audit.performanceResults
   */
  export type Audit$performanceResultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PerformanceResult
     */
    select?: PerformanceResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PerformanceResult
     */
    omit?: PerformanceResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PerformanceResultInclude<ExtArgs> | null
    where?: PerformanceResultWhereInput
    orderBy?: PerformanceResultOrderByWithRelationInput | PerformanceResultOrderByWithRelationInput[]
    cursor?: PerformanceResultWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PerformanceResultScalarFieldEnum | PerformanceResultScalarFieldEnum[]
  }

  /**
   * Audit.technicalSeoResults
   */
  export type Audit$technicalSeoResultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TechnicalSEOResult
     */
    select?: TechnicalSEOResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TechnicalSEOResult
     */
    omit?: TechnicalSEOResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TechnicalSEOResultInclude<ExtArgs> | null
    where?: TechnicalSEOResultWhereInput
    orderBy?: TechnicalSEOResultOrderByWithRelationInput | TechnicalSEOResultOrderByWithRelationInput[]
    cursor?: TechnicalSEOResultWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TechnicalSEOResultScalarFieldEnum | TechnicalSEOResultScalarFieldEnum[]
  }

  /**
   * Audit.accessibilityIssues
   */
  export type Audit$accessibilityIssuesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AccessibilityIssue
     */
    select?: AccessibilityIssueSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AccessibilityIssue
     */
    omit?: AccessibilityIssueOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccessibilityIssueInclude<ExtArgs> | null
    where?: AccessibilityIssueWhereInput
    orderBy?: AccessibilityIssueOrderByWithRelationInput | AccessibilityIssueOrderByWithRelationInput[]
    cursor?: AccessibilityIssueWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AccessibilityIssueScalarFieldEnum | AccessibilityIssueScalarFieldEnum[]
  }

  /**
   * Audit.auditHistory
   */
  export type Audit$auditHistoryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditHistory
     */
    select?: AuditHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditHistory
     */
    omit?: AuditHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditHistoryInclude<ExtArgs> | null
    where?: AuditHistoryWhereInput
  }

  /**
   * Audit.report
   */
  export type Audit$reportArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Report
     */
    omit?: ReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportInclude<ExtArgs> | null
    where?: ReportWhereInput
  }

  /**
   * Audit without action
   */
  export type AuditDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Audit
     */
    select?: AuditSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Audit
     */
    omit?: AuditOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditInclude<ExtArgs> | null
  }


  /**
   * Model CrawledPage
   */

  export type AggregateCrawledPage = {
    _count: CrawledPageCountAggregateOutputType | null
    _avg: CrawledPageAvgAggregateOutputType | null
    _sum: CrawledPageSumAggregateOutputType | null
    _min: CrawledPageMinAggregateOutputType | null
    _max: CrawledPageMaxAggregateOutputType | null
  }

  export type CrawledPageAvgAggregateOutputType = {
    depth: number | null
    statusCode: number | null
    responseTimeMs: number | null
    pageSizeBytes: number | null
    h2Count: number | null
    wordCount: number | null
    imagesTotal: number | null
    imagesMissingAlt: number | null
    internalLinks: number | null
    externalLinks: number | null
  }

  export type CrawledPageSumAggregateOutputType = {
    depth: number | null
    statusCode: number | null
    responseTimeMs: number | null
    pageSizeBytes: number | null
    h2Count: number | null
    wordCount: number | null
    imagesTotal: number | null
    imagesMissingAlt: number | null
    internalLinks: number | null
    externalLinks: number | null
  }

  export type CrawledPageMinAggregateOutputType = {
    id: string | null
    auditId: string | null
    url: string | null
    normalizedUrl: string | null
    depth: number | null
    statusCode: number | null
    contentType: string | null
    responseTimeMs: number | null
    pageSizeBytes: number | null
    title: string | null
    metaDescription: string | null
    canonicalUrl: string | null
    robotsMeta: string | null
    xRobotsTag: string | null
    h2Count: number | null
    wordCount: number | null
    imagesTotal: number | null
    imagesMissingAlt: number | null
    internalLinks: number | null
    externalLinks: number | null
    hasViewport: boolean | null
    hasLangAttr: boolean | null
    jsonLdValid: boolean | null
    createdAt: Date | null
  }

  export type CrawledPageMaxAggregateOutputType = {
    id: string | null
    auditId: string | null
    url: string | null
    normalizedUrl: string | null
    depth: number | null
    statusCode: number | null
    contentType: string | null
    responseTimeMs: number | null
    pageSizeBytes: number | null
    title: string | null
    metaDescription: string | null
    canonicalUrl: string | null
    robotsMeta: string | null
    xRobotsTag: string | null
    h2Count: number | null
    wordCount: number | null
    imagesTotal: number | null
    imagesMissingAlt: number | null
    internalLinks: number | null
    externalLinks: number | null
    hasViewport: boolean | null
    hasLangAttr: boolean | null
    jsonLdValid: boolean | null
    createdAt: Date | null
  }

  export type CrawledPageCountAggregateOutputType = {
    id: number
    auditId: number
    url: number
    normalizedUrl: number
    depth: number
    statusCode: number
    redirectChain: number
    contentType: number
    responseTimeMs: number
    pageSizeBytes: number
    title: number
    metaDescription: number
    canonicalUrl: number
    robotsMeta: number
    xRobotsTag: number
    h1Tags: number
    h2Count: number
    wordCount: number
    imagesTotal: number
    imagesMissingAlt: number
    internalLinks: number
    externalLinks: number
    hasViewport: number
    hasLangAttr: number
    jsonLdValid: number
    createdAt: number
    _all: number
  }


  export type CrawledPageAvgAggregateInputType = {
    depth?: true
    statusCode?: true
    responseTimeMs?: true
    pageSizeBytes?: true
    h2Count?: true
    wordCount?: true
    imagesTotal?: true
    imagesMissingAlt?: true
    internalLinks?: true
    externalLinks?: true
  }

  export type CrawledPageSumAggregateInputType = {
    depth?: true
    statusCode?: true
    responseTimeMs?: true
    pageSizeBytes?: true
    h2Count?: true
    wordCount?: true
    imagesTotal?: true
    imagesMissingAlt?: true
    internalLinks?: true
    externalLinks?: true
  }

  export type CrawledPageMinAggregateInputType = {
    id?: true
    auditId?: true
    url?: true
    normalizedUrl?: true
    depth?: true
    statusCode?: true
    contentType?: true
    responseTimeMs?: true
    pageSizeBytes?: true
    title?: true
    metaDescription?: true
    canonicalUrl?: true
    robotsMeta?: true
    xRobotsTag?: true
    h2Count?: true
    wordCount?: true
    imagesTotal?: true
    imagesMissingAlt?: true
    internalLinks?: true
    externalLinks?: true
    hasViewport?: true
    hasLangAttr?: true
    jsonLdValid?: true
    createdAt?: true
  }

  export type CrawledPageMaxAggregateInputType = {
    id?: true
    auditId?: true
    url?: true
    normalizedUrl?: true
    depth?: true
    statusCode?: true
    contentType?: true
    responseTimeMs?: true
    pageSizeBytes?: true
    title?: true
    metaDescription?: true
    canonicalUrl?: true
    robotsMeta?: true
    xRobotsTag?: true
    h2Count?: true
    wordCount?: true
    imagesTotal?: true
    imagesMissingAlt?: true
    internalLinks?: true
    externalLinks?: true
    hasViewport?: true
    hasLangAttr?: true
    jsonLdValid?: true
    createdAt?: true
  }

  export type CrawledPageCountAggregateInputType = {
    id?: true
    auditId?: true
    url?: true
    normalizedUrl?: true
    depth?: true
    statusCode?: true
    redirectChain?: true
    contentType?: true
    responseTimeMs?: true
    pageSizeBytes?: true
    title?: true
    metaDescription?: true
    canonicalUrl?: true
    robotsMeta?: true
    xRobotsTag?: true
    h1Tags?: true
    h2Count?: true
    wordCount?: true
    imagesTotal?: true
    imagesMissingAlt?: true
    internalLinks?: true
    externalLinks?: true
    hasViewport?: true
    hasLangAttr?: true
    jsonLdValid?: true
    createdAt?: true
    _all?: true
  }

  export type CrawledPageAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CrawledPage to aggregate.
     */
    where?: CrawledPageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CrawledPages to fetch.
     */
    orderBy?: CrawledPageOrderByWithRelationInput | CrawledPageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CrawledPageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CrawledPages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CrawledPages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CrawledPages
    **/
    _count?: true | CrawledPageCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CrawledPageAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CrawledPageSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CrawledPageMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CrawledPageMaxAggregateInputType
  }

  export type GetCrawledPageAggregateType<T extends CrawledPageAggregateArgs> = {
        [P in keyof T & keyof AggregateCrawledPage]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCrawledPage[P]>
      : GetScalarType<T[P], AggregateCrawledPage[P]>
  }




  export type CrawledPageGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CrawledPageWhereInput
    orderBy?: CrawledPageOrderByWithAggregationInput | CrawledPageOrderByWithAggregationInput[]
    by: CrawledPageScalarFieldEnum[] | CrawledPageScalarFieldEnum
    having?: CrawledPageScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CrawledPageCountAggregateInputType | true
    _avg?: CrawledPageAvgAggregateInputType
    _sum?: CrawledPageSumAggregateInputType
    _min?: CrawledPageMinAggregateInputType
    _max?: CrawledPageMaxAggregateInputType
  }

  export type CrawledPageGroupByOutputType = {
    id: string
    auditId: string
    url: string
    normalizedUrl: string
    depth: number
    statusCode: number | null
    redirectChain: JsonValue | null
    contentType: string | null
    responseTimeMs: number | null
    pageSizeBytes: number | null
    title: string | null
    metaDescription: string | null
    canonicalUrl: string | null
    robotsMeta: string | null
    xRobotsTag: string | null
    h1Tags: string[]
    h2Count: number
    wordCount: number
    imagesTotal: number
    imagesMissingAlt: number
    internalLinks: number
    externalLinks: number
    hasViewport: boolean
    hasLangAttr: boolean
    jsonLdValid: boolean | null
    createdAt: Date
    _count: CrawledPageCountAggregateOutputType | null
    _avg: CrawledPageAvgAggregateOutputType | null
    _sum: CrawledPageSumAggregateOutputType | null
    _min: CrawledPageMinAggregateOutputType | null
    _max: CrawledPageMaxAggregateOutputType | null
  }

  type GetCrawledPageGroupByPayload<T extends CrawledPageGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CrawledPageGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CrawledPageGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CrawledPageGroupByOutputType[P]>
            : GetScalarType<T[P], CrawledPageGroupByOutputType[P]>
        }
      >
    >


  export type CrawledPageSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    auditId?: boolean
    url?: boolean
    normalizedUrl?: boolean
    depth?: boolean
    statusCode?: boolean
    redirectChain?: boolean
    contentType?: boolean
    responseTimeMs?: boolean
    pageSizeBytes?: boolean
    title?: boolean
    metaDescription?: boolean
    canonicalUrl?: boolean
    robotsMeta?: boolean
    xRobotsTag?: boolean
    h1Tags?: boolean
    h2Count?: boolean
    wordCount?: boolean
    imagesTotal?: boolean
    imagesMissingAlt?: boolean
    internalLinks?: boolean
    externalLinks?: boolean
    hasViewport?: boolean
    hasLangAttr?: boolean
    jsonLdValid?: boolean
    createdAt?: boolean
    audit?: boolean | AuditDefaultArgs<ExtArgs>
    seoIssues?: boolean | CrawledPage$seoIssuesArgs<ExtArgs>
    _count?: boolean | CrawledPageCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["crawledPage"]>

  export type CrawledPageSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    auditId?: boolean
    url?: boolean
    normalizedUrl?: boolean
    depth?: boolean
    statusCode?: boolean
    redirectChain?: boolean
    contentType?: boolean
    responseTimeMs?: boolean
    pageSizeBytes?: boolean
    title?: boolean
    metaDescription?: boolean
    canonicalUrl?: boolean
    robotsMeta?: boolean
    xRobotsTag?: boolean
    h1Tags?: boolean
    h2Count?: boolean
    wordCount?: boolean
    imagesTotal?: boolean
    imagesMissingAlt?: boolean
    internalLinks?: boolean
    externalLinks?: boolean
    hasViewport?: boolean
    hasLangAttr?: boolean
    jsonLdValid?: boolean
    createdAt?: boolean
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["crawledPage"]>

  export type CrawledPageSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    auditId?: boolean
    url?: boolean
    normalizedUrl?: boolean
    depth?: boolean
    statusCode?: boolean
    redirectChain?: boolean
    contentType?: boolean
    responseTimeMs?: boolean
    pageSizeBytes?: boolean
    title?: boolean
    metaDescription?: boolean
    canonicalUrl?: boolean
    robotsMeta?: boolean
    xRobotsTag?: boolean
    h1Tags?: boolean
    h2Count?: boolean
    wordCount?: boolean
    imagesTotal?: boolean
    imagesMissingAlt?: boolean
    internalLinks?: boolean
    externalLinks?: boolean
    hasViewport?: boolean
    hasLangAttr?: boolean
    jsonLdValid?: boolean
    createdAt?: boolean
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["crawledPage"]>

  export type CrawledPageSelectScalar = {
    id?: boolean
    auditId?: boolean
    url?: boolean
    normalizedUrl?: boolean
    depth?: boolean
    statusCode?: boolean
    redirectChain?: boolean
    contentType?: boolean
    responseTimeMs?: boolean
    pageSizeBytes?: boolean
    title?: boolean
    metaDescription?: boolean
    canonicalUrl?: boolean
    robotsMeta?: boolean
    xRobotsTag?: boolean
    h1Tags?: boolean
    h2Count?: boolean
    wordCount?: boolean
    imagesTotal?: boolean
    imagesMissingAlt?: boolean
    internalLinks?: boolean
    externalLinks?: boolean
    hasViewport?: boolean
    hasLangAttr?: boolean
    jsonLdValid?: boolean
    createdAt?: boolean
  }

  export type CrawledPageOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "auditId" | "url" | "normalizedUrl" | "depth" | "statusCode" | "redirectChain" | "contentType" | "responseTimeMs" | "pageSizeBytes" | "title" | "metaDescription" | "canonicalUrl" | "robotsMeta" | "xRobotsTag" | "h1Tags" | "h2Count" | "wordCount" | "imagesTotal" | "imagesMissingAlt" | "internalLinks" | "externalLinks" | "hasViewport" | "hasLangAttr" | "jsonLdValid" | "createdAt", ExtArgs["result"]["crawledPage"]>
  export type CrawledPageInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    audit?: boolean | AuditDefaultArgs<ExtArgs>
    seoIssues?: boolean | CrawledPage$seoIssuesArgs<ExtArgs>
    _count?: boolean | CrawledPageCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type CrawledPageIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }
  export type CrawledPageIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }

  export type $CrawledPagePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CrawledPage"
    objects: {
      audit: Prisma.$AuditPayload<ExtArgs>
      seoIssues: Prisma.$SEOIssuePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      auditId: string
      url: string
      normalizedUrl: string
      depth: number
      statusCode: number | null
      redirectChain: Prisma.JsonValue | null
      contentType: string | null
      responseTimeMs: number | null
      pageSizeBytes: number | null
      title: string | null
      metaDescription: string | null
      canonicalUrl: string | null
      robotsMeta: string | null
      xRobotsTag: string | null
      h1Tags: string[]
      h2Count: number
      wordCount: number
      imagesTotal: number
      imagesMissingAlt: number
      internalLinks: number
      externalLinks: number
      hasViewport: boolean
      hasLangAttr: boolean
      jsonLdValid: boolean | null
      createdAt: Date
    }, ExtArgs["result"]["crawledPage"]>
    composites: {}
  }

  type CrawledPageGetPayload<S extends boolean | null | undefined | CrawledPageDefaultArgs> = $Result.GetResult<Prisma.$CrawledPagePayload, S>

  type CrawledPageCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CrawledPageFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CrawledPageCountAggregateInputType | true
    }

  export interface CrawledPageDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CrawledPage'], meta: { name: 'CrawledPage' } }
    /**
     * Find zero or one CrawledPage that matches the filter.
     * @param {CrawledPageFindUniqueArgs} args - Arguments to find a CrawledPage
     * @example
     * // Get one CrawledPage
     * const crawledPage = await prisma.crawledPage.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CrawledPageFindUniqueArgs>(args: SelectSubset<T, CrawledPageFindUniqueArgs<ExtArgs>>): Prisma__CrawledPageClient<$Result.GetResult<Prisma.$CrawledPagePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one CrawledPage that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CrawledPageFindUniqueOrThrowArgs} args - Arguments to find a CrawledPage
     * @example
     * // Get one CrawledPage
     * const crawledPage = await prisma.crawledPage.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CrawledPageFindUniqueOrThrowArgs>(args: SelectSubset<T, CrawledPageFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CrawledPageClient<$Result.GetResult<Prisma.$CrawledPagePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CrawledPage that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CrawledPageFindFirstArgs} args - Arguments to find a CrawledPage
     * @example
     * // Get one CrawledPage
     * const crawledPage = await prisma.crawledPage.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CrawledPageFindFirstArgs>(args?: SelectSubset<T, CrawledPageFindFirstArgs<ExtArgs>>): Prisma__CrawledPageClient<$Result.GetResult<Prisma.$CrawledPagePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CrawledPage that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CrawledPageFindFirstOrThrowArgs} args - Arguments to find a CrawledPage
     * @example
     * // Get one CrawledPage
     * const crawledPage = await prisma.crawledPage.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CrawledPageFindFirstOrThrowArgs>(args?: SelectSubset<T, CrawledPageFindFirstOrThrowArgs<ExtArgs>>): Prisma__CrawledPageClient<$Result.GetResult<Prisma.$CrawledPagePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more CrawledPages that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CrawledPageFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CrawledPages
     * const crawledPages = await prisma.crawledPage.findMany()
     * 
     * // Get first 10 CrawledPages
     * const crawledPages = await prisma.crawledPage.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const crawledPageWithIdOnly = await prisma.crawledPage.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CrawledPageFindManyArgs>(args?: SelectSubset<T, CrawledPageFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CrawledPagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a CrawledPage.
     * @param {CrawledPageCreateArgs} args - Arguments to create a CrawledPage.
     * @example
     * // Create one CrawledPage
     * const CrawledPage = await prisma.crawledPage.create({
     *   data: {
     *     // ... data to create a CrawledPage
     *   }
     * })
     * 
     */
    create<T extends CrawledPageCreateArgs>(args: SelectSubset<T, CrawledPageCreateArgs<ExtArgs>>): Prisma__CrawledPageClient<$Result.GetResult<Prisma.$CrawledPagePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many CrawledPages.
     * @param {CrawledPageCreateManyArgs} args - Arguments to create many CrawledPages.
     * @example
     * // Create many CrawledPages
     * const crawledPage = await prisma.crawledPage.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CrawledPageCreateManyArgs>(args?: SelectSubset<T, CrawledPageCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CrawledPages and returns the data saved in the database.
     * @param {CrawledPageCreateManyAndReturnArgs} args - Arguments to create many CrawledPages.
     * @example
     * // Create many CrawledPages
     * const crawledPage = await prisma.crawledPage.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CrawledPages and only return the `id`
     * const crawledPageWithIdOnly = await prisma.crawledPage.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CrawledPageCreateManyAndReturnArgs>(args?: SelectSubset<T, CrawledPageCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CrawledPagePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a CrawledPage.
     * @param {CrawledPageDeleteArgs} args - Arguments to delete one CrawledPage.
     * @example
     * // Delete one CrawledPage
     * const CrawledPage = await prisma.crawledPage.delete({
     *   where: {
     *     // ... filter to delete one CrawledPage
     *   }
     * })
     * 
     */
    delete<T extends CrawledPageDeleteArgs>(args: SelectSubset<T, CrawledPageDeleteArgs<ExtArgs>>): Prisma__CrawledPageClient<$Result.GetResult<Prisma.$CrawledPagePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one CrawledPage.
     * @param {CrawledPageUpdateArgs} args - Arguments to update one CrawledPage.
     * @example
     * // Update one CrawledPage
     * const crawledPage = await prisma.crawledPage.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CrawledPageUpdateArgs>(args: SelectSubset<T, CrawledPageUpdateArgs<ExtArgs>>): Prisma__CrawledPageClient<$Result.GetResult<Prisma.$CrawledPagePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more CrawledPages.
     * @param {CrawledPageDeleteManyArgs} args - Arguments to filter CrawledPages to delete.
     * @example
     * // Delete a few CrawledPages
     * const { count } = await prisma.crawledPage.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CrawledPageDeleteManyArgs>(args?: SelectSubset<T, CrawledPageDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CrawledPages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CrawledPageUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CrawledPages
     * const crawledPage = await prisma.crawledPage.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CrawledPageUpdateManyArgs>(args: SelectSubset<T, CrawledPageUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CrawledPages and returns the data updated in the database.
     * @param {CrawledPageUpdateManyAndReturnArgs} args - Arguments to update many CrawledPages.
     * @example
     * // Update many CrawledPages
     * const crawledPage = await prisma.crawledPage.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more CrawledPages and only return the `id`
     * const crawledPageWithIdOnly = await prisma.crawledPage.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CrawledPageUpdateManyAndReturnArgs>(args: SelectSubset<T, CrawledPageUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CrawledPagePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one CrawledPage.
     * @param {CrawledPageUpsertArgs} args - Arguments to update or create a CrawledPage.
     * @example
     * // Update or create a CrawledPage
     * const crawledPage = await prisma.crawledPage.upsert({
     *   create: {
     *     // ... data to create a CrawledPage
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CrawledPage we want to update
     *   }
     * })
     */
    upsert<T extends CrawledPageUpsertArgs>(args: SelectSubset<T, CrawledPageUpsertArgs<ExtArgs>>): Prisma__CrawledPageClient<$Result.GetResult<Prisma.$CrawledPagePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of CrawledPages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CrawledPageCountArgs} args - Arguments to filter CrawledPages to count.
     * @example
     * // Count the number of CrawledPages
     * const count = await prisma.crawledPage.count({
     *   where: {
     *     // ... the filter for the CrawledPages we want to count
     *   }
     * })
    **/
    count<T extends CrawledPageCountArgs>(
      args?: Subset<T, CrawledPageCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CrawledPageCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CrawledPage.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CrawledPageAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CrawledPageAggregateArgs>(args: Subset<T, CrawledPageAggregateArgs>): Prisma.PrismaPromise<GetCrawledPageAggregateType<T>>

    /**
     * Group by CrawledPage.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CrawledPageGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CrawledPageGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CrawledPageGroupByArgs['orderBy'] }
        : { orderBy?: CrawledPageGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CrawledPageGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCrawledPageGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CrawledPage model
   */
  readonly fields: CrawledPageFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CrawledPage.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CrawledPageClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    audit<T extends AuditDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AuditDefaultArgs<ExtArgs>>): Prisma__AuditClient<$Result.GetResult<Prisma.$AuditPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    seoIssues<T extends CrawledPage$seoIssuesArgs<ExtArgs> = {}>(args?: Subset<T, CrawledPage$seoIssuesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SEOIssuePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the CrawledPage model
   */
  interface CrawledPageFieldRefs {
    readonly id: FieldRef<"CrawledPage", 'String'>
    readonly auditId: FieldRef<"CrawledPage", 'String'>
    readonly url: FieldRef<"CrawledPage", 'String'>
    readonly normalizedUrl: FieldRef<"CrawledPage", 'String'>
    readonly depth: FieldRef<"CrawledPage", 'Int'>
    readonly statusCode: FieldRef<"CrawledPage", 'Int'>
    readonly redirectChain: FieldRef<"CrawledPage", 'Json'>
    readonly contentType: FieldRef<"CrawledPage", 'String'>
    readonly responseTimeMs: FieldRef<"CrawledPage", 'Int'>
    readonly pageSizeBytes: FieldRef<"CrawledPage", 'Int'>
    readonly title: FieldRef<"CrawledPage", 'String'>
    readonly metaDescription: FieldRef<"CrawledPage", 'String'>
    readonly canonicalUrl: FieldRef<"CrawledPage", 'String'>
    readonly robotsMeta: FieldRef<"CrawledPage", 'String'>
    readonly xRobotsTag: FieldRef<"CrawledPage", 'String'>
    readonly h1Tags: FieldRef<"CrawledPage", 'String[]'>
    readonly h2Count: FieldRef<"CrawledPage", 'Int'>
    readonly wordCount: FieldRef<"CrawledPage", 'Int'>
    readonly imagesTotal: FieldRef<"CrawledPage", 'Int'>
    readonly imagesMissingAlt: FieldRef<"CrawledPage", 'Int'>
    readonly internalLinks: FieldRef<"CrawledPage", 'Int'>
    readonly externalLinks: FieldRef<"CrawledPage", 'Int'>
    readonly hasViewport: FieldRef<"CrawledPage", 'Boolean'>
    readonly hasLangAttr: FieldRef<"CrawledPage", 'Boolean'>
    readonly jsonLdValid: FieldRef<"CrawledPage", 'Boolean'>
    readonly createdAt: FieldRef<"CrawledPage", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * CrawledPage findUnique
   */
  export type CrawledPageFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrawledPage
     */
    select?: CrawledPageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CrawledPage
     */
    omit?: CrawledPageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrawledPageInclude<ExtArgs> | null
    /**
     * Filter, which CrawledPage to fetch.
     */
    where: CrawledPageWhereUniqueInput
  }

  /**
   * CrawledPage findUniqueOrThrow
   */
  export type CrawledPageFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrawledPage
     */
    select?: CrawledPageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CrawledPage
     */
    omit?: CrawledPageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrawledPageInclude<ExtArgs> | null
    /**
     * Filter, which CrawledPage to fetch.
     */
    where: CrawledPageWhereUniqueInput
  }

  /**
   * CrawledPage findFirst
   */
  export type CrawledPageFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrawledPage
     */
    select?: CrawledPageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CrawledPage
     */
    omit?: CrawledPageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrawledPageInclude<ExtArgs> | null
    /**
     * Filter, which CrawledPage to fetch.
     */
    where?: CrawledPageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CrawledPages to fetch.
     */
    orderBy?: CrawledPageOrderByWithRelationInput | CrawledPageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CrawledPages.
     */
    cursor?: CrawledPageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CrawledPages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CrawledPages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CrawledPages.
     */
    distinct?: CrawledPageScalarFieldEnum | CrawledPageScalarFieldEnum[]
  }

  /**
   * CrawledPage findFirstOrThrow
   */
  export type CrawledPageFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrawledPage
     */
    select?: CrawledPageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CrawledPage
     */
    omit?: CrawledPageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrawledPageInclude<ExtArgs> | null
    /**
     * Filter, which CrawledPage to fetch.
     */
    where?: CrawledPageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CrawledPages to fetch.
     */
    orderBy?: CrawledPageOrderByWithRelationInput | CrawledPageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CrawledPages.
     */
    cursor?: CrawledPageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CrawledPages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CrawledPages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CrawledPages.
     */
    distinct?: CrawledPageScalarFieldEnum | CrawledPageScalarFieldEnum[]
  }

  /**
   * CrawledPage findMany
   */
  export type CrawledPageFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrawledPage
     */
    select?: CrawledPageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CrawledPage
     */
    omit?: CrawledPageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrawledPageInclude<ExtArgs> | null
    /**
     * Filter, which CrawledPages to fetch.
     */
    where?: CrawledPageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CrawledPages to fetch.
     */
    orderBy?: CrawledPageOrderByWithRelationInput | CrawledPageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CrawledPages.
     */
    cursor?: CrawledPageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CrawledPages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CrawledPages.
     */
    skip?: number
    distinct?: CrawledPageScalarFieldEnum | CrawledPageScalarFieldEnum[]
  }

  /**
   * CrawledPage create
   */
  export type CrawledPageCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrawledPage
     */
    select?: CrawledPageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CrawledPage
     */
    omit?: CrawledPageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrawledPageInclude<ExtArgs> | null
    /**
     * The data needed to create a CrawledPage.
     */
    data: XOR<CrawledPageCreateInput, CrawledPageUncheckedCreateInput>
  }

  /**
   * CrawledPage createMany
   */
  export type CrawledPageCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CrawledPages.
     */
    data: CrawledPageCreateManyInput | CrawledPageCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CrawledPage createManyAndReturn
   */
  export type CrawledPageCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrawledPage
     */
    select?: CrawledPageSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CrawledPage
     */
    omit?: CrawledPageOmit<ExtArgs> | null
    /**
     * The data used to create many CrawledPages.
     */
    data: CrawledPageCreateManyInput | CrawledPageCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrawledPageIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * CrawledPage update
   */
  export type CrawledPageUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrawledPage
     */
    select?: CrawledPageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CrawledPage
     */
    omit?: CrawledPageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrawledPageInclude<ExtArgs> | null
    /**
     * The data needed to update a CrawledPage.
     */
    data: XOR<CrawledPageUpdateInput, CrawledPageUncheckedUpdateInput>
    /**
     * Choose, which CrawledPage to update.
     */
    where: CrawledPageWhereUniqueInput
  }

  /**
   * CrawledPage updateMany
   */
  export type CrawledPageUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CrawledPages.
     */
    data: XOR<CrawledPageUpdateManyMutationInput, CrawledPageUncheckedUpdateManyInput>
    /**
     * Filter which CrawledPages to update
     */
    where?: CrawledPageWhereInput
    /**
     * Limit how many CrawledPages to update.
     */
    limit?: number
  }

  /**
   * CrawledPage updateManyAndReturn
   */
  export type CrawledPageUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrawledPage
     */
    select?: CrawledPageSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CrawledPage
     */
    omit?: CrawledPageOmit<ExtArgs> | null
    /**
     * The data used to update CrawledPages.
     */
    data: XOR<CrawledPageUpdateManyMutationInput, CrawledPageUncheckedUpdateManyInput>
    /**
     * Filter which CrawledPages to update
     */
    where?: CrawledPageWhereInput
    /**
     * Limit how many CrawledPages to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrawledPageIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * CrawledPage upsert
   */
  export type CrawledPageUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrawledPage
     */
    select?: CrawledPageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CrawledPage
     */
    omit?: CrawledPageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrawledPageInclude<ExtArgs> | null
    /**
     * The filter to search for the CrawledPage to update in case it exists.
     */
    where: CrawledPageWhereUniqueInput
    /**
     * In case the CrawledPage found by the `where` argument doesn't exist, create a new CrawledPage with this data.
     */
    create: XOR<CrawledPageCreateInput, CrawledPageUncheckedCreateInput>
    /**
     * In case the CrawledPage was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CrawledPageUpdateInput, CrawledPageUncheckedUpdateInput>
  }

  /**
   * CrawledPage delete
   */
  export type CrawledPageDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrawledPage
     */
    select?: CrawledPageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CrawledPage
     */
    omit?: CrawledPageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrawledPageInclude<ExtArgs> | null
    /**
     * Filter which CrawledPage to delete.
     */
    where: CrawledPageWhereUniqueInput
  }

  /**
   * CrawledPage deleteMany
   */
  export type CrawledPageDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CrawledPages to delete
     */
    where?: CrawledPageWhereInput
    /**
     * Limit how many CrawledPages to delete.
     */
    limit?: number
  }

  /**
   * CrawledPage.seoIssues
   */
  export type CrawledPage$seoIssuesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SEOIssue
     */
    select?: SEOIssueSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SEOIssue
     */
    omit?: SEOIssueOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SEOIssueInclude<ExtArgs> | null
    where?: SEOIssueWhereInput
    orderBy?: SEOIssueOrderByWithRelationInput | SEOIssueOrderByWithRelationInput[]
    cursor?: SEOIssueWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SEOIssueScalarFieldEnum | SEOIssueScalarFieldEnum[]
  }

  /**
   * CrawledPage without action
   */
  export type CrawledPageDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrawledPage
     */
    select?: CrawledPageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CrawledPage
     */
    omit?: CrawledPageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrawledPageInclude<ExtArgs> | null
  }


  /**
   * Model SEOIssue
   */

  export type AggregateSEOIssue = {
    _count: SEOIssueCountAggregateOutputType | null
    _min: SEOIssueMinAggregateOutputType | null
    _max: SEOIssueMaxAggregateOutputType | null
  }

  export type SEOIssueMinAggregateOutputType = {
    id: string | null
    auditId: string | null
    crawledPageId: string | null
    category: string | null
    code: string | null
    title: string | null
    description: string | null
    affectedUrl: string | null
    severity: $Enums.IssueSeverity | null
    explanation: string | null
    recommendation: string | null
    isInconclusive: boolean | null
    createdAt: Date | null
  }

  export type SEOIssueMaxAggregateOutputType = {
    id: string | null
    auditId: string | null
    crawledPageId: string | null
    category: string | null
    code: string | null
    title: string | null
    description: string | null
    affectedUrl: string | null
    severity: $Enums.IssueSeverity | null
    explanation: string | null
    recommendation: string | null
    isInconclusive: boolean | null
    createdAt: Date | null
  }

  export type SEOIssueCountAggregateOutputType = {
    id: number
    auditId: number
    crawledPageId: number
    category: number
    code: number
    title: number
    description: number
    affectedUrl: number
    severity: number
    explanation: number
    recommendation: number
    isInconclusive: number
    createdAt: number
    _all: number
  }


  export type SEOIssueMinAggregateInputType = {
    id?: true
    auditId?: true
    crawledPageId?: true
    category?: true
    code?: true
    title?: true
    description?: true
    affectedUrl?: true
    severity?: true
    explanation?: true
    recommendation?: true
    isInconclusive?: true
    createdAt?: true
  }

  export type SEOIssueMaxAggregateInputType = {
    id?: true
    auditId?: true
    crawledPageId?: true
    category?: true
    code?: true
    title?: true
    description?: true
    affectedUrl?: true
    severity?: true
    explanation?: true
    recommendation?: true
    isInconclusive?: true
    createdAt?: true
  }

  export type SEOIssueCountAggregateInputType = {
    id?: true
    auditId?: true
    crawledPageId?: true
    category?: true
    code?: true
    title?: true
    description?: true
    affectedUrl?: true
    severity?: true
    explanation?: true
    recommendation?: true
    isInconclusive?: true
    createdAt?: true
    _all?: true
  }

  export type SEOIssueAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SEOIssue to aggregate.
     */
    where?: SEOIssueWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SEOIssues to fetch.
     */
    orderBy?: SEOIssueOrderByWithRelationInput | SEOIssueOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SEOIssueWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SEOIssues from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SEOIssues.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SEOIssues
    **/
    _count?: true | SEOIssueCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SEOIssueMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SEOIssueMaxAggregateInputType
  }

  export type GetSEOIssueAggregateType<T extends SEOIssueAggregateArgs> = {
        [P in keyof T & keyof AggregateSEOIssue]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSEOIssue[P]>
      : GetScalarType<T[P], AggregateSEOIssue[P]>
  }




  export type SEOIssueGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SEOIssueWhereInput
    orderBy?: SEOIssueOrderByWithAggregationInput | SEOIssueOrderByWithAggregationInput[]
    by: SEOIssueScalarFieldEnum[] | SEOIssueScalarFieldEnum
    having?: SEOIssueScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SEOIssueCountAggregateInputType | true
    _min?: SEOIssueMinAggregateInputType
    _max?: SEOIssueMaxAggregateInputType
  }

  export type SEOIssueGroupByOutputType = {
    id: string
    auditId: string
    crawledPageId: string | null
    category: string
    code: string
    title: string
    description: string
    affectedUrl: string
    severity: $Enums.IssueSeverity
    explanation: string
    recommendation: string
    isInconclusive: boolean
    createdAt: Date
    _count: SEOIssueCountAggregateOutputType | null
    _min: SEOIssueMinAggregateOutputType | null
    _max: SEOIssueMaxAggregateOutputType | null
  }

  type GetSEOIssueGroupByPayload<T extends SEOIssueGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SEOIssueGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SEOIssueGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SEOIssueGroupByOutputType[P]>
            : GetScalarType<T[P], SEOIssueGroupByOutputType[P]>
        }
      >
    >


  export type SEOIssueSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    auditId?: boolean
    crawledPageId?: boolean
    category?: boolean
    code?: boolean
    title?: boolean
    description?: boolean
    affectedUrl?: boolean
    severity?: boolean
    explanation?: boolean
    recommendation?: boolean
    isInconclusive?: boolean
    createdAt?: boolean
    audit?: boolean | AuditDefaultArgs<ExtArgs>
    crawledPage?: boolean | SEOIssue$crawledPageArgs<ExtArgs>
  }, ExtArgs["result"]["sEOIssue"]>

  export type SEOIssueSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    auditId?: boolean
    crawledPageId?: boolean
    category?: boolean
    code?: boolean
    title?: boolean
    description?: boolean
    affectedUrl?: boolean
    severity?: boolean
    explanation?: boolean
    recommendation?: boolean
    isInconclusive?: boolean
    createdAt?: boolean
    audit?: boolean | AuditDefaultArgs<ExtArgs>
    crawledPage?: boolean | SEOIssue$crawledPageArgs<ExtArgs>
  }, ExtArgs["result"]["sEOIssue"]>

  export type SEOIssueSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    auditId?: boolean
    crawledPageId?: boolean
    category?: boolean
    code?: boolean
    title?: boolean
    description?: boolean
    affectedUrl?: boolean
    severity?: boolean
    explanation?: boolean
    recommendation?: boolean
    isInconclusive?: boolean
    createdAt?: boolean
    audit?: boolean | AuditDefaultArgs<ExtArgs>
    crawledPage?: boolean | SEOIssue$crawledPageArgs<ExtArgs>
  }, ExtArgs["result"]["sEOIssue"]>

  export type SEOIssueSelectScalar = {
    id?: boolean
    auditId?: boolean
    crawledPageId?: boolean
    category?: boolean
    code?: boolean
    title?: boolean
    description?: boolean
    affectedUrl?: boolean
    severity?: boolean
    explanation?: boolean
    recommendation?: boolean
    isInconclusive?: boolean
    createdAt?: boolean
  }

  export type SEOIssueOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "auditId" | "crawledPageId" | "category" | "code" | "title" | "description" | "affectedUrl" | "severity" | "explanation" | "recommendation" | "isInconclusive" | "createdAt", ExtArgs["result"]["sEOIssue"]>
  export type SEOIssueInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    audit?: boolean | AuditDefaultArgs<ExtArgs>
    crawledPage?: boolean | SEOIssue$crawledPageArgs<ExtArgs>
  }
  export type SEOIssueIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    audit?: boolean | AuditDefaultArgs<ExtArgs>
    crawledPage?: boolean | SEOIssue$crawledPageArgs<ExtArgs>
  }
  export type SEOIssueIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    audit?: boolean | AuditDefaultArgs<ExtArgs>
    crawledPage?: boolean | SEOIssue$crawledPageArgs<ExtArgs>
  }

  export type $SEOIssuePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SEOIssue"
    objects: {
      audit: Prisma.$AuditPayload<ExtArgs>
      crawledPage: Prisma.$CrawledPagePayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      auditId: string
      crawledPageId: string | null
      category: string
      code: string
      title: string
      description: string
      affectedUrl: string
      severity: $Enums.IssueSeverity
      explanation: string
      recommendation: string
      isInconclusive: boolean
      createdAt: Date
    }, ExtArgs["result"]["sEOIssue"]>
    composites: {}
  }

  type SEOIssueGetPayload<S extends boolean | null | undefined | SEOIssueDefaultArgs> = $Result.GetResult<Prisma.$SEOIssuePayload, S>

  type SEOIssueCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SEOIssueFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SEOIssueCountAggregateInputType | true
    }

  export interface SEOIssueDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SEOIssue'], meta: { name: 'SEOIssue' } }
    /**
     * Find zero or one SEOIssue that matches the filter.
     * @param {SEOIssueFindUniqueArgs} args - Arguments to find a SEOIssue
     * @example
     * // Get one SEOIssue
     * const sEOIssue = await prisma.sEOIssue.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SEOIssueFindUniqueArgs>(args: SelectSubset<T, SEOIssueFindUniqueArgs<ExtArgs>>): Prisma__SEOIssueClient<$Result.GetResult<Prisma.$SEOIssuePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one SEOIssue that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SEOIssueFindUniqueOrThrowArgs} args - Arguments to find a SEOIssue
     * @example
     * // Get one SEOIssue
     * const sEOIssue = await prisma.sEOIssue.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SEOIssueFindUniqueOrThrowArgs>(args: SelectSubset<T, SEOIssueFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SEOIssueClient<$Result.GetResult<Prisma.$SEOIssuePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SEOIssue that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SEOIssueFindFirstArgs} args - Arguments to find a SEOIssue
     * @example
     * // Get one SEOIssue
     * const sEOIssue = await prisma.sEOIssue.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SEOIssueFindFirstArgs>(args?: SelectSubset<T, SEOIssueFindFirstArgs<ExtArgs>>): Prisma__SEOIssueClient<$Result.GetResult<Prisma.$SEOIssuePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SEOIssue that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SEOIssueFindFirstOrThrowArgs} args - Arguments to find a SEOIssue
     * @example
     * // Get one SEOIssue
     * const sEOIssue = await prisma.sEOIssue.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SEOIssueFindFirstOrThrowArgs>(args?: SelectSubset<T, SEOIssueFindFirstOrThrowArgs<ExtArgs>>): Prisma__SEOIssueClient<$Result.GetResult<Prisma.$SEOIssuePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more SEOIssues that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SEOIssueFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SEOIssues
     * const sEOIssues = await prisma.sEOIssue.findMany()
     * 
     * // Get first 10 SEOIssues
     * const sEOIssues = await prisma.sEOIssue.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const sEOIssueWithIdOnly = await prisma.sEOIssue.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SEOIssueFindManyArgs>(args?: SelectSubset<T, SEOIssueFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SEOIssuePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a SEOIssue.
     * @param {SEOIssueCreateArgs} args - Arguments to create a SEOIssue.
     * @example
     * // Create one SEOIssue
     * const SEOIssue = await prisma.sEOIssue.create({
     *   data: {
     *     // ... data to create a SEOIssue
     *   }
     * })
     * 
     */
    create<T extends SEOIssueCreateArgs>(args: SelectSubset<T, SEOIssueCreateArgs<ExtArgs>>): Prisma__SEOIssueClient<$Result.GetResult<Prisma.$SEOIssuePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many SEOIssues.
     * @param {SEOIssueCreateManyArgs} args - Arguments to create many SEOIssues.
     * @example
     * // Create many SEOIssues
     * const sEOIssue = await prisma.sEOIssue.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SEOIssueCreateManyArgs>(args?: SelectSubset<T, SEOIssueCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SEOIssues and returns the data saved in the database.
     * @param {SEOIssueCreateManyAndReturnArgs} args - Arguments to create many SEOIssues.
     * @example
     * // Create many SEOIssues
     * const sEOIssue = await prisma.sEOIssue.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SEOIssues and only return the `id`
     * const sEOIssueWithIdOnly = await prisma.sEOIssue.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SEOIssueCreateManyAndReturnArgs>(args?: SelectSubset<T, SEOIssueCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SEOIssuePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a SEOIssue.
     * @param {SEOIssueDeleteArgs} args - Arguments to delete one SEOIssue.
     * @example
     * // Delete one SEOIssue
     * const SEOIssue = await prisma.sEOIssue.delete({
     *   where: {
     *     // ... filter to delete one SEOIssue
     *   }
     * })
     * 
     */
    delete<T extends SEOIssueDeleteArgs>(args: SelectSubset<T, SEOIssueDeleteArgs<ExtArgs>>): Prisma__SEOIssueClient<$Result.GetResult<Prisma.$SEOIssuePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one SEOIssue.
     * @param {SEOIssueUpdateArgs} args - Arguments to update one SEOIssue.
     * @example
     * // Update one SEOIssue
     * const sEOIssue = await prisma.sEOIssue.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SEOIssueUpdateArgs>(args: SelectSubset<T, SEOIssueUpdateArgs<ExtArgs>>): Prisma__SEOIssueClient<$Result.GetResult<Prisma.$SEOIssuePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more SEOIssues.
     * @param {SEOIssueDeleteManyArgs} args - Arguments to filter SEOIssues to delete.
     * @example
     * // Delete a few SEOIssues
     * const { count } = await prisma.sEOIssue.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SEOIssueDeleteManyArgs>(args?: SelectSubset<T, SEOIssueDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SEOIssues.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SEOIssueUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SEOIssues
     * const sEOIssue = await prisma.sEOIssue.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SEOIssueUpdateManyArgs>(args: SelectSubset<T, SEOIssueUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SEOIssues and returns the data updated in the database.
     * @param {SEOIssueUpdateManyAndReturnArgs} args - Arguments to update many SEOIssues.
     * @example
     * // Update many SEOIssues
     * const sEOIssue = await prisma.sEOIssue.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more SEOIssues and only return the `id`
     * const sEOIssueWithIdOnly = await prisma.sEOIssue.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SEOIssueUpdateManyAndReturnArgs>(args: SelectSubset<T, SEOIssueUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SEOIssuePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one SEOIssue.
     * @param {SEOIssueUpsertArgs} args - Arguments to update or create a SEOIssue.
     * @example
     * // Update or create a SEOIssue
     * const sEOIssue = await prisma.sEOIssue.upsert({
     *   create: {
     *     // ... data to create a SEOIssue
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SEOIssue we want to update
     *   }
     * })
     */
    upsert<T extends SEOIssueUpsertArgs>(args: SelectSubset<T, SEOIssueUpsertArgs<ExtArgs>>): Prisma__SEOIssueClient<$Result.GetResult<Prisma.$SEOIssuePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of SEOIssues.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SEOIssueCountArgs} args - Arguments to filter SEOIssues to count.
     * @example
     * // Count the number of SEOIssues
     * const count = await prisma.sEOIssue.count({
     *   where: {
     *     // ... the filter for the SEOIssues we want to count
     *   }
     * })
    **/
    count<T extends SEOIssueCountArgs>(
      args?: Subset<T, SEOIssueCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SEOIssueCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SEOIssue.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SEOIssueAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SEOIssueAggregateArgs>(args: Subset<T, SEOIssueAggregateArgs>): Prisma.PrismaPromise<GetSEOIssueAggregateType<T>>

    /**
     * Group by SEOIssue.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SEOIssueGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SEOIssueGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SEOIssueGroupByArgs['orderBy'] }
        : { orderBy?: SEOIssueGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SEOIssueGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSEOIssueGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SEOIssue model
   */
  readonly fields: SEOIssueFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SEOIssue.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SEOIssueClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    audit<T extends AuditDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AuditDefaultArgs<ExtArgs>>): Prisma__AuditClient<$Result.GetResult<Prisma.$AuditPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    crawledPage<T extends SEOIssue$crawledPageArgs<ExtArgs> = {}>(args?: Subset<T, SEOIssue$crawledPageArgs<ExtArgs>>): Prisma__CrawledPageClient<$Result.GetResult<Prisma.$CrawledPagePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the SEOIssue model
   */
  interface SEOIssueFieldRefs {
    readonly id: FieldRef<"SEOIssue", 'String'>
    readonly auditId: FieldRef<"SEOIssue", 'String'>
    readonly crawledPageId: FieldRef<"SEOIssue", 'String'>
    readonly category: FieldRef<"SEOIssue", 'String'>
    readonly code: FieldRef<"SEOIssue", 'String'>
    readonly title: FieldRef<"SEOIssue", 'String'>
    readonly description: FieldRef<"SEOIssue", 'String'>
    readonly affectedUrl: FieldRef<"SEOIssue", 'String'>
    readonly severity: FieldRef<"SEOIssue", 'IssueSeverity'>
    readonly explanation: FieldRef<"SEOIssue", 'String'>
    readonly recommendation: FieldRef<"SEOIssue", 'String'>
    readonly isInconclusive: FieldRef<"SEOIssue", 'Boolean'>
    readonly createdAt: FieldRef<"SEOIssue", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * SEOIssue findUnique
   */
  export type SEOIssueFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SEOIssue
     */
    select?: SEOIssueSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SEOIssue
     */
    omit?: SEOIssueOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SEOIssueInclude<ExtArgs> | null
    /**
     * Filter, which SEOIssue to fetch.
     */
    where: SEOIssueWhereUniqueInput
  }

  /**
   * SEOIssue findUniqueOrThrow
   */
  export type SEOIssueFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SEOIssue
     */
    select?: SEOIssueSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SEOIssue
     */
    omit?: SEOIssueOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SEOIssueInclude<ExtArgs> | null
    /**
     * Filter, which SEOIssue to fetch.
     */
    where: SEOIssueWhereUniqueInput
  }

  /**
   * SEOIssue findFirst
   */
  export type SEOIssueFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SEOIssue
     */
    select?: SEOIssueSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SEOIssue
     */
    omit?: SEOIssueOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SEOIssueInclude<ExtArgs> | null
    /**
     * Filter, which SEOIssue to fetch.
     */
    where?: SEOIssueWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SEOIssues to fetch.
     */
    orderBy?: SEOIssueOrderByWithRelationInput | SEOIssueOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SEOIssues.
     */
    cursor?: SEOIssueWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SEOIssues from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SEOIssues.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SEOIssues.
     */
    distinct?: SEOIssueScalarFieldEnum | SEOIssueScalarFieldEnum[]
  }

  /**
   * SEOIssue findFirstOrThrow
   */
  export type SEOIssueFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SEOIssue
     */
    select?: SEOIssueSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SEOIssue
     */
    omit?: SEOIssueOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SEOIssueInclude<ExtArgs> | null
    /**
     * Filter, which SEOIssue to fetch.
     */
    where?: SEOIssueWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SEOIssues to fetch.
     */
    orderBy?: SEOIssueOrderByWithRelationInput | SEOIssueOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SEOIssues.
     */
    cursor?: SEOIssueWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SEOIssues from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SEOIssues.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SEOIssues.
     */
    distinct?: SEOIssueScalarFieldEnum | SEOIssueScalarFieldEnum[]
  }

  /**
   * SEOIssue findMany
   */
  export type SEOIssueFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SEOIssue
     */
    select?: SEOIssueSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SEOIssue
     */
    omit?: SEOIssueOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SEOIssueInclude<ExtArgs> | null
    /**
     * Filter, which SEOIssues to fetch.
     */
    where?: SEOIssueWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SEOIssues to fetch.
     */
    orderBy?: SEOIssueOrderByWithRelationInput | SEOIssueOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SEOIssues.
     */
    cursor?: SEOIssueWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SEOIssues from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SEOIssues.
     */
    skip?: number
    distinct?: SEOIssueScalarFieldEnum | SEOIssueScalarFieldEnum[]
  }

  /**
   * SEOIssue create
   */
  export type SEOIssueCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SEOIssue
     */
    select?: SEOIssueSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SEOIssue
     */
    omit?: SEOIssueOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SEOIssueInclude<ExtArgs> | null
    /**
     * The data needed to create a SEOIssue.
     */
    data: XOR<SEOIssueCreateInput, SEOIssueUncheckedCreateInput>
  }

  /**
   * SEOIssue createMany
   */
  export type SEOIssueCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SEOIssues.
     */
    data: SEOIssueCreateManyInput | SEOIssueCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SEOIssue createManyAndReturn
   */
  export type SEOIssueCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SEOIssue
     */
    select?: SEOIssueSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SEOIssue
     */
    omit?: SEOIssueOmit<ExtArgs> | null
    /**
     * The data used to create many SEOIssues.
     */
    data: SEOIssueCreateManyInput | SEOIssueCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SEOIssueIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * SEOIssue update
   */
  export type SEOIssueUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SEOIssue
     */
    select?: SEOIssueSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SEOIssue
     */
    omit?: SEOIssueOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SEOIssueInclude<ExtArgs> | null
    /**
     * The data needed to update a SEOIssue.
     */
    data: XOR<SEOIssueUpdateInput, SEOIssueUncheckedUpdateInput>
    /**
     * Choose, which SEOIssue to update.
     */
    where: SEOIssueWhereUniqueInput
  }

  /**
   * SEOIssue updateMany
   */
  export type SEOIssueUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SEOIssues.
     */
    data: XOR<SEOIssueUpdateManyMutationInput, SEOIssueUncheckedUpdateManyInput>
    /**
     * Filter which SEOIssues to update
     */
    where?: SEOIssueWhereInput
    /**
     * Limit how many SEOIssues to update.
     */
    limit?: number
  }

  /**
   * SEOIssue updateManyAndReturn
   */
  export type SEOIssueUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SEOIssue
     */
    select?: SEOIssueSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SEOIssue
     */
    omit?: SEOIssueOmit<ExtArgs> | null
    /**
     * The data used to update SEOIssues.
     */
    data: XOR<SEOIssueUpdateManyMutationInput, SEOIssueUncheckedUpdateManyInput>
    /**
     * Filter which SEOIssues to update
     */
    where?: SEOIssueWhereInput
    /**
     * Limit how many SEOIssues to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SEOIssueIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * SEOIssue upsert
   */
  export type SEOIssueUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SEOIssue
     */
    select?: SEOIssueSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SEOIssue
     */
    omit?: SEOIssueOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SEOIssueInclude<ExtArgs> | null
    /**
     * The filter to search for the SEOIssue to update in case it exists.
     */
    where: SEOIssueWhereUniqueInput
    /**
     * In case the SEOIssue found by the `where` argument doesn't exist, create a new SEOIssue with this data.
     */
    create: XOR<SEOIssueCreateInput, SEOIssueUncheckedCreateInput>
    /**
     * In case the SEOIssue was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SEOIssueUpdateInput, SEOIssueUncheckedUpdateInput>
  }

  /**
   * SEOIssue delete
   */
  export type SEOIssueDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SEOIssue
     */
    select?: SEOIssueSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SEOIssue
     */
    omit?: SEOIssueOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SEOIssueInclude<ExtArgs> | null
    /**
     * Filter which SEOIssue to delete.
     */
    where: SEOIssueWhereUniqueInput
  }

  /**
   * SEOIssue deleteMany
   */
  export type SEOIssueDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SEOIssues to delete
     */
    where?: SEOIssueWhereInput
    /**
     * Limit how many SEOIssues to delete.
     */
    limit?: number
  }

  /**
   * SEOIssue.crawledPage
   */
  export type SEOIssue$crawledPageArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrawledPage
     */
    select?: CrawledPageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CrawledPage
     */
    omit?: CrawledPageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrawledPageInclude<ExtArgs> | null
    where?: CrawledPageWhereInput
  }

  /**
   * SEOIssue without action
   */
  export type SEOIssueDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SEOIssue
     */
    select?: SEOIssueSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SEOIssue
     */
    omit?: SEOIssueOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SEOIssueInclude<ExtArgs> | null
  }


  /**
   * Model BrokenLink
   */

  export type AggregateBrokenLink = {
    _count: BrokenLinkCountAggregateOutputType | null
    _avg: BrokenLinkAvgAggregateOutputType | null
    _sum: BrokenLinkSumAggregateOutputType | null
    _min: BrokenLinkMinAggregateOutputType | null
    _max: BrokenLinkMaxAggregateOutputType | null
  }

  export type BrokenLinkAvgAggregateOutputType = {
    statusCode: number | null
    redirectCount: number | null
  }

  export type BrokenLinkSumAggregateOutputType = {
    statusCode: number | null
    redirectCount: number | null
  }

  export type BrokenLinkMinAggregateOutputType = {
    id: string | null
    auditId: string | null
    sourceUrl: string | null
    destinationUrl: string | null
    anchorText: string | null
    statusCode: number | null
    errorReason: string | null
    linkType: $Enums.LinkType | null
    redirectCount: number | null
    severity: $Enums.IssueSeverity | null
    recommendation: string | null
    createdAt: Date | null
  }

  export type BrokenLinkMaxAggregateOutputType = {
    id: string | null
    auditId: string | null
    sourceUrl: string | null
    destinationUrl: string | null
    anchorText: string | null
    statusCode: number | null
    errorReason: string | null
    linkType: $Enums.LinkType | null
    redirectCount: number | null
    severity: $Enums.IssueSeverity | null
    recommendation: string | null
    createdAt: Date | null
  }

  export type BrokenLinkCountAggregateOutputType = {
    id: number
    auditId: number
    sourceUrl: number
    destinationUrl: number
    anchorText: number
    statusCode: number
    errorReason: number
    linkType: number
    redirectCount: number
    severity: number
    recommendation: number
    createdAt: number
    _all: number
  }


  export type BrokenLinkAvgAggregateInputType = {
    statusCode?: true
    redirectCount?: true
  }

  export type BrokenLinkSumAggregateInputType = {
    statusCode?: true
    redirectCount?: true
  }

  export type BrokenLinkMinAggregateInputType = {
    id?: true
    auditId?: true
    sourceUrl?: true
    destinationUrl?: true
    anchorText?: true
    statusCode?: true
    errorReason?: true
    linkType?: true
    redirectCount?: true
    severity?: true
    recommendation?: true
    createdAt?: true
  }

  export type BrokenLinkMaxAggregateInputType = {
    id?: true
    auditId?: true
    sourceUrl?: true
    destinationUrl?: true
    anchorText?: true
    statusCode?: true
    errorReason?: true
    linkType?: true
    redirectCount?: true
    severity?: true
    recommendation?: true
    createdAt?: true
  }

  export type BrokenLinkCountAggregateInputType = {
    id?: true
    auditId?: true
    sourceUrl?: true
    destinationUrl?: true
    anchorText?: true
    statusCode?: true
    errorReason?: true
    linkType?: true
    redirectCount?: true
    severity?: true
    recommendation?: true
    createdAt?: true
    _all?: true
  }

  export type BrokenLinkAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BrokenLink to aggregate.
     */
    where?: BrokenLinkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BrokenLinks to fetch.
     */
    orderBy?: BrokenLinkOrderByWithRelationInput | BrokenLinkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BrokenLinkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BrokenLinks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BrokenLinks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned BrokenLinks
    **/
    _count?: true | BrokenLinkCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: BrokenLinkAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: BrokenLinkSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BrokenLinkMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BrokenLinkMaxAggregateInputType
  }

  export type GetBrokenLinkAggregateType<T extends BrokenLinkAggregateArgs> = {
        [P in keyof T & keyof AggregateBrokenLink]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBrokenLink[P]>
      : GetScalarType<T[P], AggregateBrokenLink[P]>
  }




  export type BrokenLinkGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BrokenLinkWhereInput
    orderBy?: BrokenLinkOrderByWithAggregationInput | BrokenLinkOrderByWithAggregationInput[]
    by: BrokenLinkScalarFieldEnum[] | BrokenLinkScalarFieldEnum
    having?: BrokenLinkScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BrokenLinkCountAggregateInputType | true
    _avg?: BrokenLinkAvgAggregateInputType
    _sum?: BrokenLinkSumAggregateInputType
    _min?: BrokenLinkMinAggregateInputType
    _max?: BrokenLinkMaxAggregateInputType
  }

  export type BrokenLinkGroupByOutputType = {
    id: string
    auditId: string
    sourceUrl: string
    destinationUrl: string
    anchorText: string | null
    statusCode: number | null
    errorReason: string | null
    linkType: $Enums.LinkType
    redirectCount: number
    severity: $Enums.IssueSeverity
    recommendation: string
    createdAt: Date
    _count: BrokenLinkCountAggregateOutputType | null
    _avg: BrokenLinkAvgAggregateOutputType | null
    _sum: BrokenLinkSumAggregateOutputType | null
    _min: BrokenLinkMinAggregateOutputType | null
    _max: BrokenLinkMaxAggregateOutputType | null
  }

  type GetBrokenLinkGroupByPayload<T extends BrokenLinkGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BrokenLinkGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BrokenLinkGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BrokenLinkGroupByOutputType[P]>
            : GetScalarType<T[P], BrokenLinkGroupByOutputType[P]>
        }
      >
    >


  export type BrokenLinkSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    auditId?: boolean
    sourceUrl?: boolean
    destinationUrl?: boolean
    anchorText?: boolean
    statusCode?: boolean
    errorReason?: boolean
    linkType?: boolean
    redirectCount?: boolean
    severity?: boolean
    recommendation?: boolean
    createdAt?: boolean
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["brokenLink"]>

  export type BrokenLinkSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    auditId?: boolean
    sourceUrl?: boolean
    destinationUrl?: boolean
    anchorText?: boolean
    statusCode?: boolean
    errorReason?: boolean
    linkType?: boolean
    redirectCount?: boolean
    severity?: boolean
    recommendation?: boolean
    createdAt?: boolean
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["brokenLink"]>

  export type BrokenLinkSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    auditId?: boolean
    sourceUrl?: boolean
    destinationUrl?: boolean
    anchorText?: boolean
    statusCode?: boolean
    errorReason?: boolean
    linkType?: boolean
    redirectCount?: boolean
    severity?: boolean
    recommendation?: boolean
    createdAt?: boolean
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["brokenLink"]>

  export type BrokenLinkSelectScalar = {
    id?: boolean
    auditId?: boolean
    sourceUrl?: boolean
    destinationUrl?: boolean
    anchorText?: boolean
    statusCode?: boolean
    errorReason?: boolean
    linkType?: boolean
    redirectCount?: boolean
    severity?: boolean
    recommendation?: boolean
    createdAt?: boolean
  }

  export type BrokenLinkOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "auditId" | "sourceUrl" | "destinationUrl" | "anchorText" | "statusCode" | "errorReason" | "linkType" | "redirectCount" | "severity" | "recommendation" | "createdAt", ExtArgs["result"]["brokenLink"]>
  export type BrokenLinkInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }
  export type BrokenLinkIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }
  export type BrokenLinkIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }

  export type $BrokenLinkPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "BrokenLink"
    objects: {
      audit: Prisma.$AuditPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      auditId: string
      sourceUrl: string
      destinationUrl: string
      anchorText: string | null
      statusCode: number | null
      errorReason: string | null
      linkType: $Enums.LinkType
      redirectCount: number
      severity: $Enums.IssueSeverity
      recommendation: string
      createdAt: Date
    }, ExtArgs["result"]["brokenLink"]>
    composites: {}
  }

  type BrokenLinkGetPayload<S extends boolean | null | undefined | BrokenLinkDefaultArgs> = $Result.GetResult<Prisma.$BrokenLinkPayload, S>

  type BrokenLinkCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<BrokenLinkFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: BrokenLinkCountAggregateInputType | true
    }

  export interface BrokenLinkDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['BrokenLink'], meta: { name: 'BrokenLink' } }
    /**
     * Find zero or one BrokenLink that matches the filter.
     * @param {BrokenLinkFindUniqueArgs} args - Arguments to find a BrokenLink
     * @example
     * // Get one BrokenLink
     * const brokenLink = await prisma.brokenLink.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BrokenLinkFindUniqueArgs>(args: SelectSubset<T, BrokenLinkFindUniqueArgs<ExtArgs>>): Prisma__BrokenLinkClient<$Result.GetResult<Prisma.$BrokenLinkPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one BrokenLink that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {BrokenLinkFindUniqueOrThrowArgs} args - Arguments to find a BrokenLink
     * @example
     * // Get one BrokenLink
     * const brokenLink = await prisma.brokenLink.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BrokenLinkFindUniqueOrThrowArgs>(args: SelectSubset<T, BrokenLinkFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BrokenLinkClient<$Result.GetResult<Prisma.$BrokenLinkPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first BrokenLink that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BrokenLinkFindFirstArgs} args - Arguments to find a BrokenLink
     * @example
     * // Get one BrokenLink
     * const brokenLink = await prisma.brokenLink.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BrokenLinkFindFirstArgs>(args?: SelectSubset<T, BrokenLinkFindFirstArgs<ExtArgs>>): Prisma__BrokenLinkClient<$Result.GetResult<Prisma.$BrokenLinkPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first BrokenLink that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BrokenLinkFindFirstOrThrowArgs} args - Arguments to find a BrokenLink
     * @example
     * // Get one BrokenLink
     * const brokenLink = await prisma.brokenLink.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BrokenLinkFindFirstOrThrowArgs>(args?: SelectSubset<T, BrokenLinkFindFirstOrThrowArgs<ExtArgs>>): Prisma__BrokenLinkClient<$Result.GetResult<Prisma.$BrokenLinkPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more BrokenLinks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BrokenLinkFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all BrokenLinks
     * const brokenLinks = await prisma.brokenLink.findMany()
     * 
     * // Get first 10 BrokenLinks
     * const brokenLinks = await prisma.brokenLink.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const brokenLinkWithIdOnly = await prisma.brokenLink.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends BrokenLinkFindManyArgs>(args?: SelectSubset<T, BrokenLinkFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BrokenLinkPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a BrokenLink.
     * @param {BrokenLinkCreateArgs} args - Arguments to create a BrokenLink.
     * @example
     * // Create one BrokenLink
     * const BrokenLink = await prisma.brokenLink.create({
     *   data: {
     *     // ... data to create a BrokenLink
     *   }
     * })
     * 
     */
    create<T extends BrokenLinkCreateArgs>(args: SelectSubset<T, BrokenLinkCreateArgs<ExtArgs>>): Prisma__BrokenLinkClient<$Result.GetResult<Prisma.$BrokenLinkPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many BrokenLinks.
     * @param {BrokenLinkCreateManyArgs} args - Arguments to create many BrokenLinks.
     * @example
     * // Create many BrokenLinks
     * const brokenLink = await prisma.brokenLink.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BrokenLinkCreateManyArgs>(args?: SelectSubset<T, BrokenLinkCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many BrokenLinks and returns the data saved in the database.
     * @param {BrokenLinkCreateManyAndReturnArgs} args - Arguments to create many BrokenLinks.
     * @example
     * // Create many BrokenLinks
     * const brokenLink = await prisma.brokenLink.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many BrokenLinks and only return the `id`
     * const brokenLinkWithIdOnly = await prisma.brokenLink.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends BrokenLinkCreateManyAndReturnArgs>(args?: SelectSubset<T, BrokenLinkCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BrokenLinkPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a BrokenLink.
     * @param {BrokenLinkDeleteArgs} args - Arguments to delete one BrokenLink.
     * @example
     * // Delete one BrokenLink
     * const BrokenLink = await prisma.brokenLink.delete({
     *   where: {
     *     // ... filter to delete one BrokenLink
     *   }
     * })
     * 
     */
    delete<T extends BrokenLinkDeleteArgs>(args: SelectSubset<T, BrokenLinkDeleteArgs<ExtArgs>>): Prisma__BrokenLinkClient<$Result.GetResult<Prisma.$BrokenLinkPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one BrokenLink.
     * @param {BrokenLinkUpdateArgs} args - Arguments to update one BrokenLink.
     * @example
     * // Update one BrokenLink
     * const brokenLink = await prisma.brokenLink.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BrokenLinkUpdateArgs>(args: SelectSubset<T, BrokenLinkUpdateArgs<ExtArgs>>): Prisma__BrokenLinkClient<$Result.GetResult<Prisma.$BrokenLinkPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more BrokenLinks.
     * @param {BrokenLinkDeleteManyArgs} args - Arguments to filter BrokenLinks to delete.
     * @example
     * // Delete a few BrokenLinks
     * const { count } = await prisma.brokenLink.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BrokenLinkDeleteManyArgs>(args?: SelectSubset<T, BrokenLinkDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BrokenLinks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BrokenLinkUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many BrokenLinks
     * const brokenLink = await prisma.brokenLink.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BrokenLinkUpdateManyArgs>(args: SelectSubset<T, BrokenLinkUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BrokenLinks and returns the data updated in the database.
     * @param {BrokenLinkUpdateManyAndReturnArgs} args - Arguments to update many BrokenLinks.
     * @example
     * // Update many BrokenLinks
     * const brokenLink = await prisma.brokenLink.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more BrokenLinks and only return the `id`
     * const brokenLinkWithIdOnly = await prisma.brokenLink.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends BrokenLinkUpdateManyAndReturnArgs>(args: SelectSubset<T, BrokenLinkUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BrokenLinkPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one BrokenLink.
     * @param {BrokenLinkUpsertArgs} args - Arguments to update or create a BrokenLink.
     * @example
     * // Update or create a BrokenLink
     * const brokenLink = await prisma.brokenLink.upsert({
     *   create: {
     *     // ... data to create a BrokenLink
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the BrokenLink we want to update
     *   }
     * })
     */
    upsert<T extends BrokenLinkUpsertArgs>(args: SelectSubset<T, BrokenLinkUpsertArgs<ExtArgs>>): Prisma__BrokenLinkClient<$Result.GetResult<Prisma.$BrokenLinkPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of BrokenLinks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BrokenLinkCountArgs} args - Arguments to filter BrokenLinks to count.
     * @example
     * // Count the number of BrokenLinks
     * const count = await prisma.brokenLink.count({
     *   where: {
     *     // ... the filter for the BrokenLinks we want to count
     *   }
     * })
    **/
    count<T extends BrokenLinkCountArgs>(
      args?: Subset<T, BrokenLinkCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BrokenLinkCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a BrokenLink.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BrokenLinkAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends BrokenLinkAggregateArgs>(args: Subset<T, BrokenLinkAggregateArgs>): Prisma.PrismaPromise<GetBrokenLinkAggregateType<T>>

    /**
     * Group by BrokenLink.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BrokenLinkGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends BrokenLinkGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BrokenLinkGroupByArgs['orderBy'] }
        : { orderBy?: BrokenLinkGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, BrokenLinkGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBrokenLinkGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the BrokenLink model
   */
  readonly fields: BrokenLinkFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for BrokenLink.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BrokenLinkClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    audit<T extends AuditDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AuditDefaultArgs<ExtArgs>>): Prisma__AuditClient<$Result.GetResult<Prisma.$AuditPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the BrokenLink model
   */
  interface BrokenLinkFieldRefs {
    readonly id: FieldRef<"BrokenLink", 'String'>
    readonly auditId: FieldRef<"BrokenLink", 'String'>
    readonly sourceUrl: FieldRef<"BrokenLink", 'String'>
    readonly destinationUrl: FieldRef<"BrokenLink", 'String'>
    readonly anchorText: FieldRef<"BrokenLink", 'String'>
    readonly statusCode: FieldRef<"BrokenLink", 'Int'>
    readonly errorReason: FieldRef<"BrokenLink", 'String'>
    readonly linkType: FieldRef<"BrokenLink", 'LinkType'>
    readonly redirectCount: FieldRef<"BrokenLink", 'Int'>
    readonly severity: FieldRef<"BrokenLink", 'IssueSeverity'>
    readonly recommendation: FieldRef<"BrokenLink", 'String'>
    readonly createdAt: FieldRef<"BrokenLink", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * BrokenLink findUnique
   */
  export type BrokenLinkFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BrokenLink
     */
    select?: BrokenLinkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BrokenLink
     */
    omit?: BrokenLinkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BrokenLinkInclude<ExtArgs> | null
    /**
     * Filter, which BrokenLink to fetch.
     */
    where: BrokenLinkWhereUniqueInput
  }

  /**
   * BrokenLink findUniqueOrThrow
   */
  export type BrokenLinkFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BrokenLink
     */
    select?: BrokenLinkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BrokenLink
     */
    omit?: BrokenLinkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BrokenLinkInclude<ExtArgs> | null
    /**
     * Filter, which BrokenLink to fetch.
     */
    where: BrokenLinkWhereUniqueInput
  }

  /**
   * BrokenLink findFirst
   */
  export type BrokenLinkFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BrokenLink
     */
    select?: BrokenLinkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BrokenLink
     */
    omit?: BrokenLinkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BrokenLinkInclude<ExtArgs> | null
    /**
     * Filter, which BrokenLink to fetch.
     */
    where?: BrokenLinkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BrokenLinks to fetch.
     */
    orderBy?: BrokenLinkOrderByWithRelationInput | BrokenLinkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BrokenLinks.
     */
    cursor?: BrokenLinkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BrokenLinks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BrokenLinks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BrokenLinks.
     */
    distinct?: BrokenLinkScalarFieldEnum | BrokenLinkScalarFieldEnum[]
  }

  /**
   * BrokenLink findFirstOrThrow
   */
  export type BrokenLinkFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BrokenLink
     */
    select?: BrokenLinkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BrokenLink
     */
    omit?: BrokenLinkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BrokenLinkInclude<ExtArgs> | null
    /**
     * Filter, which BrokenLink to fetch.
     */
    where?: BrokenLinkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BrokenLinks to fetch.
     */
    orderBy?: BrokenLinkOrderByWithRelationInput | BrokenLinkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BrokenLinks.
     */
    cursor?: BrokenLinkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BrokenLinks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BrokenLinks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BrokenLinks.
     */
    distinct?: BrokenLinkScalarFieldEnum | BrokenLinkScalarFieldEnum[]
  }

  /**
   * BrokenLink findMany
   */
  export type BrokenLinkFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BrokenLink
     */
    select?: BrokenLinkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BrokenLink
     */
    omit?: BrokenLinkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BrokenLinkInclude<ExtArgs> | null
    /**
     * Filter, which BrokenLinks to fetch.
     */
    where?: BrokenLinkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BrokenLinks to fetch.
     */
    orderBy?: BrokenLinkOrderByWithRelationInput | BrokenLinkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing BrokenLinks.
     */
    cursor?: BrokenLinkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BrokenLinks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BrokenLinks.
     */
    skip?: number
    distinct?: BrokenLinkScalarFieldEnum | BrokenLinkScalarFieldEnum[]
  }

  /**
   * BrokenLink create
   */
  export type BrokenLinkCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BrokenLink
     */
    select?: BrokenLinkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BrokenLink
     */
    omit?: BrokenLinkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BrokenLinkInclude<ExtArgs> | null
    /**
     * The data needed to create a BrokenLink.
     */
    data: XOR<BrokenLinkCreateInput, BrokenLinkUncheckedCreateInput>
  }

  /**
   * BrokenLink createMany
   */
  export type BrokenLinkCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many BrokenLinks.
     */
    data: BrokenLinkCreateManyInput | BrokenLinkCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * BrokenLink createManyAndReturn
   */
  export type BrokenLinkCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BrokenLink
     */
    select?: BrokenLinkSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the BrokenLink
     */
    omit?: BrokenLinkOmit<ExtArgs> | null
    /**
     * The data used to create many BrokenLinks.
     */
    data: BrokenLinkCreateManyInput | BrokenLinkCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BrokenLinkIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * BrokenLink update
   */
  export type BrokenLinkUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BrokenLink
     */
    select?: BrokenLinkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BrokenLink
     */
    omit?: BrokenLinkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BrokenLinkInclude<ExtArgs> | null
    /**
     * The data needed to update a BrokenLink.
     */
    data: XOR<BrokenLinkUpdateInput, BrokenLinkUncheckedUpdateInput>
    /**
     * Choose, which BrokenLink to update.
     */
    where: BrokenLinkWhereUniqueInput
  }

  /**
   * BrokenLink updateMany
   */
  export type BrokenLinkUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update BrokenLinks.
     */
    data: XOR<BrokenLinkUpdateManyMutationInput, BrokenLinkUncheckedUpdateManyInput>
    /**
     * Filter which BrokenLinks to update
     */
    where?: BrokenLinkWhereInput
    /**
     * Limit how many BrokenLinks to update.
     */
    limit?: number
  }

  /**
   * BrokenLink updateManyAndReturn
   */
  export type BrokenLinkUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BrokenLink
     */
    select?: BrokenLinkSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the BrokenLink
     */
    omit?: BrokenLinkOmit<ExtArgs> | null
    /**
     * The data used to update BrokenLinks.
     */
    data: XOR<BrokenLinkUpdateManyMutationInput, BrokenLinkUncheckedUpdateManyInput>
    /**
     * Filter which BrokenLinks to update
     */
    where?: BrokenLinkWhereInput
    /**
     * Limit how many BrokenLinks to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BrokenLinkIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * BrokenLink upsert
   */
  export type BrokenLinkUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BrokenLink
     */
    select?: BrokenLinkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BrokenLink
     */
    omit?: BrokenLinkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BrokenLinkInclude<ExtArgs> | null
    /**
     * The filter to search for the BrokenLink to update in case it exists.
     */
    where: BrokenLinkWhereUniqueInput
    /**
     * In case the BrokenLink found by the `where` argument doesn't exist, create a new BrokenLink with this data.
     */
    create: XOR<BrokenLinkCreateInput, BrokenLinkUncheckedCreateInput>
    /**
     * In case the BrokenLink was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BrokenLinkUpdateInput, BrokenLinkUncheckedUpdateInput>
  }

  /**
   * BrokenLink delete
   */
  export type BrokenLinkDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BrokenLink
     */
    select?: BrokenLinkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BrokenLink
     */
    omit?: BrokenLinkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BrokenLinkInclude<ExtArgs> | null
    /**
     * Filter which BrokenLink to delete.
     */
    where: BrokenLinkWhereUniqueInput
  }

  /**
   * BrokenLink deleteMany
   */
  export type BrokenLinkDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BrokenLinks to delete
     */
    where?: BrokenLinkWhereInput
    /**
     * Limit how many BrokenLinks to delete.
     */
    limit?: number
  }

  /**
   * BrokenLink without action
   */
  export type BrokenLinkDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BrokenLink
     */
    select?: BrokenLinkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BrokenLink
     */
    omit?: BrokenLinkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BrokenLinkInclude<ExtArgs> | null
  }


  /**
   * Model PerformanceResult
   */

  export type AggregatePerformanceResult = {
    _count: PerformanceResultCountAggregateOutputType | null
    _avg: PerformanceResultAvgAggregateOutputType | null
    _sum: PerformanceResultSumAggregateOutputType | null
    _min: PerformanceResultMinAggregateOutputType | null
    _max: PerformanceResultMaxAggregateOutputType | null
  }

  export type PerformanceResultAvgAggregateOutputType = {
    performanceScore: number | null
    accessibilityScore: number | null
    bestPracticesScore: number | null
    seoScore: number | null
    fcpMs: number | null
    lcpMs: number | null
    speedIndexMs: number | null
    tbtMs: number | null
    cls: number | null
    pageWeightBytes: number | null
    networkRequests: number | null
  }

  export type PerformanceResultSumAggregateOutputType = {
    performanceScore: number | null
    accessibilityScore: number | null
    bestPracticesScore: number | null
    seoScore: number | null
    fcpMs: number | null
    lcpMs: number | null
    speedIndexMs: number | null
    tbtMs: number | null
    cls: number | null
    pageWeightBytes: number | null
    networkRequests: number | null
  }

  export type PerformanceResultMinAggregateOutputType = {
    id: string | null
    auditId: string | null
    testedUrl: string | null
    formFactor: $Enums.DeviceFormFactor | null
    performanceScore: number | null
    accessibilityScore: number | null
    bestPracticesScore: number | null
    seoScore: number | null
    fcpMs: number | null
    lcpMs: number | null
    speedIndexMs: number | null
    tbtMs: number | null
    cls: number | null
    pageWeightBytes: number | null
    networkRequests: number | null
    disclaimer: string | null
    createdAt: Date | null
  }

  export type PerformanceResultMaxAggregateOutputType = {
    id: string | null
    auditId: string | null
    testedUrl: string | null
    formFactor: $Enums.DeviceFormFactor | null
    performanceScore: number | null
    accessibilityScore: number | null
    bestPracticesScore: number | null
    seoScore: number | null
    fcpMs: number | null
    lcpMs: number | null
    speedIndexMs: number | null
    tbtMs: number | null
    cls: number | null
    pageWeightBytes: number | null
    networkRequests: number | null
    disclaimer: string | null
    createdAt: Date | null
  }

  export type PerformanceResultCountAggregateOutputType = {
    id: number
    auditId: number
    testedUrl: number
    formFactor: number
    performanceScore: number
    accessibilityScore: number
    bestPracticesScore: number
    seoScore: number
    fcpMs: number
    lcpMs: number
    speedIndexMs: number
    tbtMs: number
    cls: number
    pageWeightBytes: number
    networkRequests: number
    opportunities: number
    diagnostics: number
    disclaimer: number
    createdAt: number
    _all: number
  }


  export type PerformanceResultAvgAggregateInputType = {
    performanceScore?: true
    accessibilityScore?: true
    bestPracticesScore?: true
    seoScore?: true
    fcpMs?: true
    lcpMs?: true
    speedIndexMs?: true
    tbtMs?: true
    cls?: true
    pageWeightBytes?: true
    networkRequests?: true
  }

  export type PerformanceResultSumAggregateInputType = {
    performanceScore?: true
    accessibilityScore?: true
    bestPracticesScore?: true
    seoScore?: true
    fcpMs?: true
    lcpMs?: true
    speedIndexMs?: true
    tbtMs?: true
    cls?: true
    pageWeightBytes?: true
    networkRequests?: true
  }

  export type PerformanceResultMinAggregateInputType = {
    id?: true
    auditId?: true
    testedUrl?: true
    formFactor?: true
    performanceScore?: true
    accessibilityScore?: true
    bestPracticesScore?: true
    seoScore?: true
    fcpMs?: true
    lcpMs?: true
    speedIndexMs?: true
    tbtMs?: true
    cls?: true
    pageWeightBytes?: true
    networkRequests?: true
    disclaimer?: true
    createdAt?: true
  }

  export type PerformanceResultMaxAggregateInputType = {
    id?: true
    auditId?: true
    testedUrl?: true
    formFactor?: true
    performanceScore?: true
    accessibilityScore?: true
    bestPracticesScore?: true
    seoScore?: true
    fcpMs?: true
    lcpMs?: true
    speedIndexMs?: true
    tbtMs?: true
    cls?: true
    pageWeightBytes?: true
    networkRequests?: true
    disclaimer?: true
    createdAt?: true
  }

  export type PerformanceResultCountAggregateInputType = {
    id?: true
    auditId?: true
    testedUrl?: true
    formFactor?: true
    performanceScore?: true
    accessibilityScore?: true
    bestPracticesScore?: true
    seoScore?: true
    fcpMs?: true
    lcpMs?: true
    speedIndexMs?: true
    tbtMs?: true
    cls?: true
    pageWeightBytes?: true
    networkRequests?: true
    opportunities?: true
    diagnostics?: true
    disclaimer?: true
    createdAt?: true
    _all?: true
  }

  export type PerformanceResultAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PerformanceResult to aggregate.
     */
    where?: PerformanceResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PerformanceResults to fetch.
     */
    orderBy?: PerformanceResultOrderByWithRelationInput | PerformanceResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PerformanceResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PerformanceResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PerformanceResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PerformanceResults
    **/
    _count?: true | PerformanceResultCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PerformanceResultAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PerformanceResultSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PerformanceResultMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PerformanceResultMaxAggregateInputType
  }

  export type GetPerformanceResultAggregateType<T extends PerformanceResultAggregateArgs> = {
        [P in keyof T & keyof AggregatePerformanceResult]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePerformanceResult[P]>
      : GetScalarType<T[P], AggregatePerformanceResult[P]>
  }




  export type PerformanceResultGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PerformanceResultWhereInput
    orderBy?: PerformanceResultOrderByWithAggregationInput | PerformanceResultOrderByWithAggregationInput[]
    by: PerformanceResultScalarFieldEnum[] | PerformanceResultScalarFieldEnum
    having?: PerformanceResultScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PerformanceResultCountAggregateInputType | true
    _avg?: PerformanceResultAvgAggregateInputType
    _sum?: PerformanceResultSumAggregateInputType
    _min?: PerformanceResultMinAggregateInputType
    _max?: PerformanceResultMaxAggregateInputType
  }

  export type PerformanceResultGroupByOutputType = {
    id: string
    auditId: string
    testedUrl: string
    formFactor: $Enums.DeviceFormFactor
    performanceScore: number | null
    accessibilityScore: number | null
    bestPracticesScore: number | null
    seoScore: number | null
    fcpMs: number | null
    lcpMs: number | null
    speedIndexMs: number | null
    tbtMs: number | null
    cls: number | null
    pageWeightBytes: number | null
    networkRequests: number | null
    opportunities: JsonValue | null
    diagnostics: JsonValue | null
    disclaimer: string
    createdAt: Date
    _count: PerformanceResultCountAggregateOutputType | null
    _avg: PerformanceResultAvgAggregateOutputType | null
    _sum: PerformanceResultSumAggregateOutputType | null
    _min: PerformanceResultMinAggregateOutputType | null
    _max: PerformanceResultMaxAggregateOutputType | null
  }

  type GetPerformanceResultGroupByPayload<T extends PerformanceResultGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PerformanceResultGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PerformanceResultGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PerformanceResultGroupByOutputType[P]>
            : GetScalarType<T[P], PerformanceResultGroupByOutputType[P]>
        }
      >
    >


  export type PerformanceResultSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    auditId?: boolean
    testedUrl?: boolean
    formFactor?: boolean
    performanceScore?: boolean
    accessibilityScore?: boolean
    bestPracticesScore?: boolean
    seoScore?: boolean
    fcpMs?: boolean
    lcpMs?: boolean
    speedIndexMs?: boolean
    tbtMs?: boolean
    cls?: boolean
    pageWeightBytes?: boolean
    networkRequests?: boolean
    opportunities?: boolean
    diagnostics?: boolean
    disclaimer?: boolean
    createdAt?: boolean
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["performanceResult"]>

  export type PerformanceResultSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    auditId?: boolean
    testedUrl?: boolean
    formFactor?: boolean
    performanceScore?: boolean
    accessibilityScore?: boolean
    bestPracticesScore?: boolean
    seoScore?: boolean
    fcpMs?: boolean
    lcpMs?: boolean
    speedIndexMs?: boolean
    tbtMs?: boolean
    cls?: boolean
    pageWeightBytes?: boolean
    networkRequests?: boolean
    opportunities?: boolean
    diagnostics?: boolean
    disclaimer?: boolean
    createdAt?: boolean
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["performanceResult"]>

  export type PerformanceResultSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    auditId?: boolean
    testedUrl?: boolean
    formFactor?: boolean
    performanceScore?: boolean
    accessibilityScore?: boolean
    bestPracticesScore?: boolean
    seoScore?: boolean
    fcpMs?: boolean
    lcpMs?: boolean
    speedIndexMs?: boolean
    tbtMs?: boolean
    cls?: boolean
    pageWeightBytes?: boolean
    networkRequests?: boolean
    opportunities?: boolean
    diagnostics?: boolean
    disclaimer?: boolean
    createdAt?: boolean
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["performanceResult"]>

  export type PerformanceResultSelectScalar = {
    id?: boolean
    auditId?: boolean
    testedUrl?: boolean
    formFactor?: boolean
    performanceScore?: boolean
    accessibilityScore?: boolean
    bestPracticesScore?: boolean
    seoScore?: boolean
    fcpMs?: boolean
    lcpMs?: boolean
    speedIndexMs?: boolean
    tbtMs?: boolean
    cls?: boolean
    pageWeightBytes?: boolean
    networkRequests?: boolean
    opportunities?: boolean
    diagnostics?: boolean
    disclaimer?: boolean
    createdAt?: boolean
  }

  export type PerformanceResultOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "auditId" | "testedUrl" | "formFactor" | "performanceScore" | "accessibilityScore" | "bestPracticesScore" | "seoScore" | "fcpMs" | "lcpMs" | "speedIndexMs" | "tbtMs" | "cls" | "pageWeightBytes" | "networkRequests" | "opportunities" | "diagnostics" | "disclaimer" | "createdAt", ExtArgs["result"]["performanceResult"]>
  export type PerformanceResultInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }
  export type PerformanceResultIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }
  export type PerformanceResultIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }

  export type $PerformanceResultPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PerformanceResult"
    objects: {
      audit: Prisma.$AuditPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      auditId: string
      testedUrl: string
      formFactor: $Enums.DeviceFormFactor
      performanceScore: number | null
      accessibilityScore: number | null
      bestPracticesScore: number | null
      seoScore: number | null
      fcpMs: number | null
      lcpMs: number | null
      speedIndexMs: number | null
      tbtMs: number | null
      cls: number | null
      pageWeightBytes: number | null
      networkRequests: number | null
      opportunities: Prisma.JsonValue | null
      diagnostics: Prisma.JsonValue | null
      disclaimer: string
      createdAt: Date
    }, ExtArgs["result"]["performanceResult"]>
    composites: {}
  }

  type PerformanceResultGetPayload<S extends boolean | null | undefined | PerformanceResultDefaultArgs> = $Result.GetResult<Prisma.$PerformanceResultPayload, S>

  type PerformanceResultCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PerformanceResultFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PerformanceResultCountAggregateInputType | true
    }

  export interface PerformanceResultDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PerformanceResult'], meta: { name: 'PerformanceResult' } }
    /**
     * Find zero or one PerformanceResult that matches the filter.
     * @param {PerformanceResultFindUniqueArgs} args - Arguments to find a PerformanceResult
     * @example
     * // Get one PerformanceResult
     * const performanceResult = await prisma.performanceResult.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PerformanceResultFindUniqueArgs>(args: SelectSubset<T, PerformanceResultFindUniqueArgs<ExtArgs>>): Prisma__PerformanceResultClient<$Result.GetResult<Prisma.$PerformanceResultPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PerformanceResult that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PerformanceResultFindUniqueOrThrowArgs} args - Arguments to find a PerformanceResult
     * @example
     * // Get one PerformanceResult
     * const performanceResult = await prisma.performanceResult.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PerformanceResultFindUniqueOrThrowArgs>(args: SelectSubset<T, PerformanceResultFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PerformanceResultClient<$Result.GetResult<Prisma.$PerformanceResultPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PerformanceResult that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PerformanceResultFindFirstArgs} args - Arguments to find a PerformanceResult
     * @example
     * // Get one PerformanceResult
     * const performanceResult = await prisma.performanceResult.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PerformanceResultFindFirstArgs>(args?: SelectSubset<T, PerformanceResultFindFirstArgs<ExtArgs>>): Prisma__PerformanceResultClient<$Result.GetResult<Prisma.$PerformanceResultPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PerformanceResult that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PerformanceResultFindFirstOrThrowArgs} args - Arguments to find a PerformanceResult
     * @example
     * // Get one PerformanceResult
     * const performanceResult = await prisma.performanceResult.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PerformanceResultFindFirstOrThrowArgs>(args?: SelectSubset<T, PerformanceResultFindFirstOrThrowArgs<ExtArgs>>): Prisma__PerformanceResultClient<$Result.GetResult<Prisma.$PerformanceResultPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PerformanceResults that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PerformanceResultFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PerformanceResults
     * const performanceResults = await prisma.performanceResult.findMany()
     * 
     * // Get first 10 PerformanceResults
     * const performanceResults = await prisma.performanceResult.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const performanceResultWithIdOnly = await prisma.performanceResult.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PerformanceResultFindManyArgs>(args?: SelectSubset<T, PerformanceResultFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PerformanceResultPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PerformanceResult.
     * @param {PerformanceResultCreateArgs} args - Arguments to create a PerformanceResult.
     * @example
     * // Create one PerformanceResult
     * const PerformanceResult = await prisma.performanceResult.create({
     *   data: {
     *     // ... data to create a PerformanceResult
     *   }
     * })
     * 
     */
    create<T extends PerformanceResultCreateArgs>(args: SelectSubset<T, PerformanceResultCreateArgs<ExtArgs>>): Prisma__PerformanceResultClient<$Result.GetResult<Prisma.$PerformanceResultPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PerformanceResults.
     * @param {PerformanceResultCreateManyArgs} args - Arguments to create many PerformanceResults.
     * @example
     * // Create many PerformanceResults
     * const performanceResult = await prisma.performanceResult.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PerformanceResultCreateManyArgs>(args?: SelectSubset<T, PerformanceResultCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PerformanceResults and returns the data saved in the database.
     * @param {PerformanceResultCreateManyAndReturnArgs} args - Arguments to create many PerformanceResults.
     * @example
     * // Create many PerformanceResults
     * const performanceResult = await prisma.performanceResult.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PerformanceResults and only return the `id`
     * const performanceResultWithIdOnly = await prisma.performanceResult.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PerformanceResultCreateManyAndReturnArgs>(args?: SelectSubset<T, PerformanceResultCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PerformanceResultPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PerformanceResult.
     * @param {PerformanceResultDeleteArgs} args - Arguments to delete one PerformanceResult.
     * @example
     * // Delete one PerformanceResult
     * const PerformanceResult = await prisma.performanceResult.delete({
     *   where: {
     *     // ... filter to delete one PerformanceResult
     *   }
     * })
     * 
     */
    delete<T extends PerformanceResultDeleteArgs>(args: SelectSubset<T, PerformanceResultDeleteArgs<ExtArgs>>): Prisma__PerformanceResultClient<$Result.GetResult<Prisma.$PerformanceResultPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PerformanceResult.
     * @param {PerformanceResultUpdateArgs} args - Arguments to update one PerformanceResult.
     * @example
     * // Update one PerformanceResult
     * const performanceResult = await prisma.performanceResult.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PerformanceResultUpdateArgs>(args: SelectSubset<T, PerformanceResultUpdateArgs<ExtArgs>>): Prisma__PerformanceResultClient<$Result.GetResult<Prisma.$PerformanceResultPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PerformanceResults.
     * @param {PerformanceResultDeleteManyArgs} args - Arguments to filter PerformanceResults to delete.
     * @example
     * // Delete a few PerformanceResults
     * const { count } = await prisma.performanceResult.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PerformanceResultDeleteManyArgs>(args?: SelectSubset<T, PerformanceResultDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PerformanceResults.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PerformanceResultUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PerformanceResults
     * const performanceResult = await prisma.performanceResult.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PerformanceResultUpdateManyArgs>(args: SelectSubset<T, PerformanceResultUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PerformanceResults and returns the data updated in the database.
     * @param {PerformanceResultUpdateManyAndReturnArgs} args - Arguments to update many PerformanceResults.
     * @example
     * // Update many PerformanceResults
     * const performanceResult = await prisma.performanceResult.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PerformanceResults and only return the `id`
     * const performanceResultWithIdOnly = await prisma.performanceResult.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PerformanceResultUpdateManyAndReturnArgs>(args: SelectSubset<T, PerformanceResultUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PerformanceResultPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PerformanceResult.
     * @param {PerformanceResultUpsertArgs} args - Arguments to update or create a PerformanceResult.
     * @example
     * // Update or create a PerformanceResult
     * const performanceResult = await prisma.performanceResult.upsert({
     *   create: {
     *     // ... data to create a PerformanceResult
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PerformanceResult we want to update
     *   }
     * })
     */
    upsert<T extends PerformanceResultUpsertArgs>(args: SelectSubset<T, PerformanceResultUpsertArgs<ExtArgs>>): Prisma__PerformanceResultClient<$Result.GetResult<Prisma.$PerformanceResultPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PerformanceResults.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PerformanceResultCountArgs} args - Arguments to filter PerformanceResults to count.
     * @example
     * // Count the number of PerformanceResults
     * const count = await prisma.performanceResult.count({
     *   where: {
     *     // ... the filter for the PerformanceResults we want to count
     *   }
     * })
    **/
    count<T extends PerformanceResultCountArgs>(
      args?: Subset<T, PerformanceResultCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PerformanceResultCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PerformanceResult.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PerformanceResultAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PerformanceResultAggregateArgs>(args: Subset<T, PerformanceResultAggregateArgs>): Prisma.PrismaPromise<GetPerformanceResultAggregateType<T>>

    /**
     * Group by PerformanceResult.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PerformanceResultGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PerformanceResultGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PerformanceResultGroupByArgs['orderBy'] }
        : { orderBy?: PerformanceResultGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PerformanceResultGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPerformanceResultGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PerformanceResult model
   */
  readonly fields: PerformanceResultFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PerformanceResult.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PerformanceResultClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    audit<T extends AuditDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AuditDefaultArgs<ExtArgs>>): Prisma__AuditClient<$Result.GetResult<Prisma.$AuditPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PerformanceResult model
   */
  interface PerformanceResultFieldRefs {
    readonly id: FieldRef<"PerformanceResult", 'String'>
    readonly auditId: FieldRef<"PerformanceResult", 'String'>
    readonly testedUrl: FieldRef<"PerformanceResult", 'String'>
    readonly formFactor: FieldRef<"PerformanceResult", 'DeviceFormFactor'>
    readonly performanceScore: FieldRef<"PerformanceResult", 'Float'>
    readonly accessibilityScore: FieldRef<"PerformanceResult", 'Float'>
    readonly bestPracticesScore: FieldRef<"PerformanceResult", 'Float'>
    readonly seoScore: FieldRef<"PerformanceResult", 'Float'>
    readonly fcpMs: FieldRef<"PerformanceResult", 'Float'>
    readonly lcpMs: FieldRef<"PerformanceResult", 'Float'>
    readonly speedIndexMs: FieldRef<"PerformanceResult", 'Float'>
    readonly tbtMs: FieldRef<"PerformanceResult", 'Float'>
    readonly cls: FieldRef<"PerformanceResult", 'Float'>
    readonly pageWeightBytes: FieldRef<"PerformanceResult", 'Int'>
    readonly networkRequests: FieldRef<"PerformanceResult", 'Int'>
    readonly opportunities: FieldRef<"PerformanceResult", 'Json'>
    readonly diagnostics: FieldRef<"PerformanceResult", 'Json'>
    readonly disclaimer: FieldRef<"PerformanceResult", 'String'>
    readonly createdAt: FieldRef<"PerformanceResult", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PerformanceResult findUnique
   */
  export type PerformanceResultFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PerformanceResult
     */
    select?: PerformanceResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PerformanceResult
     */
    omit?: PerformanceResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PerformanceResultInclude<ExtArgs> | null
    /**
     * Filter, which PerformanceResult to fetch.
     */
    where: PerformanceResultWhereUniqueInput
  }

  /**
   * PerformanceResult findUniqueOrThrow
   */
  export type PerformanceResultFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PerformanceResult
     */
    select?: PerformanceResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PerformanceResult
     */
    omit?: PerformanceResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PerformanceResultInclude<ExtArgs> | null
    /**
     * Filter, which PerformanceResult to fetch.
     */
    where: PerformanceResultWhereUniqueInput
  }

  /**
   * PerformanceResult findFirst
   */
  export type PerformanceResultFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PerformanceResult
     */
    select?: PerformanceResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PerformanceResult
     */
    omit?: PerformanceResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PerformanceResultInclude<ExtArgs> | null
    /**
     * Filter, which PerformanceResult to fetch.
     */
    where?: PerformanceResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PerformanceResults to fetch.
     */
    orderBy?: PerformanceResultOrderByWithRelationInput | PerformanceResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PerformanceResults.
     */
    cursor?: PerformanceResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PerformanceResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PerformanceResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PerformanceResults.
     */
    distinct?: PerformanceResultScalarFieldEnum | PerformanceResultScalarFieldEnum[]
  }

  /**
   * PerformanceResult findFirstOrThrow
   */
  export type PerformanceResultFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PerformanceResult
     */
    select?: PerformanceResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PerformanceResult
     */
    omit?: PerformanceResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PerformanceResultInclude<ExtArgs> | null
    /**
     * Filter, which PerformanceResult to fetch.
     */
    where?: PerformanceResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PerformanceResults to fetch.
     */
    orderBy?: PerformanceResultOrderByWithRelationInput | PerformanceResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PerformanceResults.
     */
    cursor?: PerformanceResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PerformanceResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PerformanceResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PerformanceResults.
     */
    distinct?: PerformanceResultScalarFieldEnum | PerformanceResultScalarFieldEnum[]
  }

  /**
   * PerformanceResult findMany
   */
  export type PerformanceResultFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PerformanceResult
     */
    select?: PerformanceResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PerformanceResult
     */
    omit?: PerformanceResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PerformanceResultInclude<ExtArgs> | null
    /**
     * Filter, which PerformanceResults to fetch.
     */
    where?: PerformanceResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PerformanceResults to fetch.
     */
    orderBy?: PerformanceResultOrderByWithRelationInput | PerformanceResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PerformanceResults.
     */
    cursor?: PerformanceResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PerformanceResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PerformanceResults.
     */
    skip?: number
    distinct?: PerformanceResultScalarFieldEnum | PerformanceResultScalarFieldEnum[]
  }

  /**
   * PerformanceResult create
   */
  export type PerformanceResultCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PerformanceResult
     */
    select?: PerformanceResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PerformanceResult
     */
    omit?: PerformanceResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PerformanceResultInclude<ExtArgs> | null
    /**
     * The data needed to create a PerformanceResult.
     */
    data: XOR<PerformanceResultCreateInput, PerformanceResultUncheckedCreateInput>
  }

  /**
   * PerformanceResult createMany
   */
  export type PerformanceResultCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PerformanceResults.
     */
    data: PerformanceResultCreateManyInput | PerformanceResultCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PerformanceResult createManyAndReturn
   */
  export type PerformanceResultCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PerformanceResult
     */
    select?: PerformanceResultSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PerformanceResult
     */
    omit?: PerformanceResultOmit<ExtArgs> | null
    /**
     * The data used to create many PerformanceResults.
     */
    data: PerformanceResultCreateManyInput | PerformanceResultCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PerformanceResultIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * PerformanceResult update
   */
  export type PerformanceResultUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PerformanceResult
     */
    select?: PerformanceResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PerformanceResult
     */
    omit?: PerformanceResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PerformanceResultInclude<ExtArgs> | null
    /**
     * The data needed to update a PerformanceResult.
     */
    data: XOR<PerformanceResultUpdateInput, PerformanceResultUncheckedUpdateInput>
    /**
     * Choose, which PerformanceResult to update.
     */
    where: PerformanceResultWhereUniqueInput
  }

  /**
   * PerformanceResult updateMany
   */
  export type PerformanceResultUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PerformanceResults.
     */
    data: XOR<PerformanceResultUpdateManyMutationInput, PerformanceResultUncheckedUpdateManyInput>
    /**
     * Filter which PerformanceResults to update
     */
    where?: PerformanceResultWhereInput
    /**
     * Limit how many PerformanceResults to update.
     */
    limit?: number
  }

  /**
   * PerformanceResult updateManyAndReturn
   */
  export type PerformanceResultUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PerformanceResult
     */
    select?: PerformanceResultSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PerformanceResult
     */
    omit?: PerformanceResultOmit<ExtArgs> | null
    /**
     * The data used to update PerformanceResults.
     */
    data: XOR<PerformanceResultUpdateManyMutationInput, PerformanceResultUncheckedUpdateManyInput>
    /**
     * Filter which PerformanceResults to update
     */
    where?: PerformanceResultWhereInput
    /**
     * Limit how many PerformanceResults to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PerformanceResultIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * PerformanceResult upsert
   */
  export type PerformanceResultUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PerformanceResult
     */
    select?: PerformanceResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PerformanceResult
     */
    omit?: PerformanceResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PerformanceResultInclude<ExtArgs> | null
    /**
     * The filter to search for the PerformanceResult to update in case it exists.
     */
    where: PerformanceResultWhereUniqueInput
    /**
     * In case the PerformanceResult found by the `where` argument doesn't exist, create a new PerformanceResult with this data.
     */
    create: XOR<PerformanceResultCreateInput, PerformanceResultUncheckedCreateInput>
    /**
     * In case the PerformanceResult was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PerformanceResultUpdateInput, PerformanceResultUncheckedUpdateInput>
  }

  /**
   * PerformanceResult delete
   */
  export type PerformanceResultDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PerformanceResult
     */
    select?: PerformanceResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PerformanceResult
     */
    omit?: PerformanceResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PerformanceResultInclude<ExtArgs> | null
    /**
     * Filter which PerformanceResult to delete.
     */
    where: PerformanceResultWhereUniqueInput
  }

  /**
   * PerformanceResult deleteMany
   */
  export type PerformanceResultDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PerformanceResults to delete
     */
    where?: PerformanceResultWhereInput
    /**
     * Limit how many PerformanceResults to delete.
     */
    limit?: number
  }

  /**
   * PerformanceResult without action
   */
  export type PerformanceResultDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PerformanceResult
     */
    select?: PerformanceResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PerformanceResult
     */
    omit?: PerformanceResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PerformanceResultInclude<ExtArgs> | null
  }


  /**
   * Model TechnicalSEOResult
   */

  export type AggregateTechnicalSEOResult = {
    _count: TechnicalSEOResultCountAggregateOutputType | null
    _min: TechnicalSEOResultMinAggregateOutputType | null
    _max: TechnicalSEOResultMaxAggregateOutputType | null
  }

  export type TechnicalSEOResultMinAggregateOutputType = {
    id: string | null
    auditId: string | null
    checkKey: string | null
    checkName: string | null
    status: $Enums.CheckStatus | null
    details: string | null
    explanation: string | null
    recommendation: string | null
    createdAt: Date | null
  }

  export type TechnicalSEOResultMaxAggregateOutputType = {
    id: string | null
    auditId: string | null
    checkKey: string | null
    checkName: string | null
    status: $Enums.CheckStatus | null
    details: string | null
    explanation: string | null
    recommendation: string | null
    createdAt: Date | null
  }

  export type TechnicalSEOResultCountAggregateOutputType = {
    id: number
    auditId: number
    checkKey: number
    checkName: number
    status: number
    details: number
    explanation: number
    recommendation: number
    createdAt: number
    _all: number
  }


  export type TechnicalSEOResultMinAggregateInputType = {
    id?: true
    auditId?: true
    checkKey?: true
    checkName?: true
    status?: true
    details?: true
    explanation?: true
    recommendation?: true
    createdAt?: true
  }

  export type TechnicalSEOResultMaxAggregateInputType = {
    id?: true
    auditId?: true
    checkKey?: true
    checkName?: true
    status?: true
    details?: true
    explanation?: true
    recommendation?: true
    createdAt?: true
  }

  export type TechnicalSEOResultCountAggregateInputType = {
    id?: true
    auditId?: true
    checkKey?: true
    checkName?: true
    status?: true
    details?: true
    explanation?: true
    recommendation?: true
    createdAt?: true
    _all?: true
  }

  export type TechnicalSEOResultAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TechnicalSEOResult to aggregate.
     */
    where?: TechnicalSEOResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TechnicalSEOResults to fetch.
     */
    orderBy?: TechnicalSEOResultOrderByWithRelationInput | TechnicalSEOResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TechnicalSEOResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TechnicalSEOResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TechnicalSEOResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned TechnicalSEOResults
    **/
    _count?: true | TechnicalSEOResultCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TechnicalSEOResultMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TechnicalSEOResultMaxAggregateInputType
  }

  export type GetTechnicalSEOResultAggregateType<T extends TechnicalSEOResultAggregateArgs> = {
        [P in keyof T & keyof AggregateTechnicalSEOResult]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTechnicalSEOResult[P]>
      : GetScalarType<T[P], AggregateTechnicalSEOResult[P]>
  }




  export type TechnicalSEOResultGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TechnicalSEOResultWhereInput
    orderBy?: TechnicalSEOResultOrderByWithAggregationInput | TechnicalSEOResultOrderByWithAggregationInput[]
    by: TechnicalSEOResultScalarFieldEnum[] | TechnicalSEOResultScalarFieldEnum
    having?: TechnicalSEOResultScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TechnicalSEOResultCountAggregateInputType | true
    _min?: TechnicalSEOResultMinAggregateInputType
    _max?: TechnicalSEOResultMaxAggregateInputType
  }

  export type TechnicalSEOResultGroupByOutputType = {
    id: string
    auditId: string
    checkKey: string
    checkName: string
    status: $Enums.CheckStatus
    details: string
    explanation: string
    recommendation: string
    createdAt: Date
    _count: TechnicalSEOResultCountAggregateOutputType | null
    _min: TechnicalSEOResultMinAggregateOutputType | null
    _max: TechnicalSEOResultMaxAggregateOutputType | null
  }

  type GetTechnicalSEOResultGroupByPayload<T extends TechnicalSEOResultGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TechnicalSEOResultGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TechnicalSEOResultGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TechnicalSEOResultGroupByOutputType[P]>
            : GetScalarType<T[P], TechnicalSEOResultGroupByOutputType[P]>
        }
      >
    >


  export type TechnicalSEOResultSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    auditId?: boolean
    checkKey?: boolean
    checkName?: boolean
    status?: boolean
    details?: boolean
    explanation?: boolean
    recommendation?: boolean
    createdAt?: boolean
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["technicalSEOResult"]>

  export type TechnicalSEOResultSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    auditId?: boolean
    checkKey?: boolean
    checkName?: boolean
    status?: boolean
    details?: boolean
    explanation?: boolean
    recommendation?: boolean
    createdAt?: boolean
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["technicalSEOResult"]>

  export type TechnicalSEOResultSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    auditId?: boolean
    checkKey?: boolean
    checkName?: boolean
    status?: boolean
    details?: boolean
    explanation?: boolean
    recommendation?: boolean
    createdAt?: boolean
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["technicalSEOResult"]>

  export type TechnicalSEOResultSelectScalar = {
    id?: boolean
    auditId?: boolean
    checkKey?: boolean
    checkName?: boolean
    status?: boolean
    details?: boolean
    explanation?: boolean
    recommendation?: boolean
    createdAt?: boolean
  }

  export type TechnicalSEOResultOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "auditId" | "checkKey" | "checkName" | "status" | "details" | "explanation" | "recommendation" | "createdAt", ExtArgs["result"]["technicalSEOResult"]>
  export type TechnicalSEOResultInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }
  export type TechnicalSEOResultIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }
  export type TechnicalSEOResultIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }

  export type $TechnicalSEOResultPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TechnicalSEOResult"
    objects: {
      audit: Prisma.$AuditPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      auditId: string
      checkKey: string
      checkName: string
      status: $Enums.CheckStatus
      details: string
      explanation: string
      recommendation: string
      createdAt: Date
    }, ExtArgs["result"]["technicalSEOResult"]>
    composites: {}
  }

  type TechnicalSEOResultGetPayload<S extends boolean | null | undefined | TechnicalSEOResultDefaultArgs> = $Result.GetResult<Prisma.$TechnicalSEOResultPayload, S>

  type TechnicalSEOResultCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TechnicalSEOResultFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TechnicalSEOResultCountAggregateInputType | true
    }

  export interface TechnicalSEOResultDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['TechnicalSEOResult'], meta: { name: 'TechnicalSEOResult' } }
    /**
     * Find zero or one TechnicalSEOResult that matches the filter.
     * @param {TechnicalSEOResultFindUniqueArgs} args - Arguments to find a TechnicalSEOResult
     * @example
     * // Get one TechnicalSEOResult
     * const technicalSEOResult = await prisma.technicalSEOResult.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TechnicalSEOResultFindUniqueArgs>(args: SelectSubset<T, TechnicalSEOResultFindUniqueArgs<ExtArgs>>): Prisma__TechnicalSEOResultClient<$Result.GetResult<Prisma.$TechnicalSEOResultPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one TechnicalSEOResult that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TechnicalSEOResultFindUniqueOrThrowArgs} args - Arguments to find a TechnicalSEOResult
     * @example
     * // Get one TechnicalSEOResult
     * const technicalSEOResult = await prisma.technicalSEOResult.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TechnicalSEOResultFindUniqueOrThrowArgs>(args: SelectSubset<T, TechnicalSEOResultFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TechnicalSEOResultClient<$Result.GetResult<Prisma.$TechnicalSEOResultPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TechnicalSEOResult that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TechnicalSEOResultFindFirstArgs} args - Arguments to find a TechnicalSEOResult
     * @example
     * // Get one TechnicalSEOResult
     * const technicalSEOResult = await prisma.technicalSEOResult.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TechnicalSEOResultFindFirstArgs>(args?: SelectSubset<T, TechnicalSEOResultFindFirstArgs<ExtArgs>>): Prisma__TechnicalSEOResultClient<$Result.GetResult<Prisma.$TechnicalSEOResultPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TechnicalSEOResult that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TechnicalSEOResultFindFirstOrThrowArgs} args - Arguments to find a TechnicalSEOResult
     * @example
     * // Get one TechnicalSEOResult
     * const technicalSEOResult = await prisma.technicalSEOResult.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TechnicalSEOResultFindFirstOrThrowArgs>(args?: SelectSubset<T, TechnicalSEOResultFindFirstOrThrowArgs<ExtArgs>>): Prisma__TechnicalSEOResultClient<$Result.GetResult<Prisma.$TechnicalSEOResultPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more TechnicalSEOResults that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TechnicalSEOResultFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TechnicalSEOResults
     * const technicalSEOResults = await prisma.technicalSEOResult.findMany()
     * 
     * // Get first 10 TechnicalSEOResults
     * const technicalSEOResults = await prisma.technicalSEOResult.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const technicalSEOResultWithIdOnly = await prisma.technicalSEOResult.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TechnicalSEOResultFindManyArgs>(args?: SelectSubset<T, TechnicalSEOResultFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TechnicalSEOResultPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a TechnicalSEOResult.
     * @param {TechnicalSEOResultCreateArgs} args - Arguments to create a TechnicalSEOResult.
     * @example
     * // Create one TechnicalSEOResult
     * const TechnicalSEOResult = await prisma.technicalSEOResult.create({
     *   data: {
     *     // ... data to create a TechnicalSEOResult
     *   }
     * })
     * 
     */
    create<T extends TechnicalSEOResultCreateArgs>(args: SelectSubset<T, TechnicalSEOResultCreateArgs<ExtArgs>>): Prisma__TechnicalSEOResultClient<$Result.GetResult<Prisma.$TechnicalSEOResultPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many TechnicalSEOResults.
     * @param {TechnicalSEOResultCreateManyArgs} args - Arguments to create many TechnicalSEOResults.
     * @example
     * // Create many TechnicalSEOResults
     * const technicalSEOResult = await prisma.technicalSEOResult.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TechnicalSEOResultCreateManyArgs>(args?: SelectSubset<T, TechnicalSEOResultCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many TechnicalSEOResults and returns the data saved in the database.
     * @param {TechnicalSEOResultCreateManyAndReturnArgs} args - Arguments to create many TechnicalSEOResults.
     * @example
     * // Create many TechnicalSEOResults
     * const technicalSEOResult = await prisma.technicalSEOResult.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many TechnicalSEOResults and only return the `id`
     * const technicalSEOResultWithIdOnly = await prisma.technicalSEOResult.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TechnicalSEOResultCreateManyAndReturnArgs>(args?: SelectSubset<T, TechnicalSEOResultCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TechnicalSEOResultPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a TechnicalSEOResult.
     * @param {TechnicalSEOResultDeleteArgs} args - Arguments to delete one TechnicalSEOResult.
     * @example
     * // Delete one TechnicalSEOResult
     * const TechnicalSEOResult = await prisma.technicalSEOResult.delete({
     *   where: {
     *     // ... filter to delete one TechnicalSEOResult
     *   }
     * })
     * 
     */
    delete<T extends TechnicalSEOResultDeleteArgs>(args: SelectSubset<T, TechnicalSEOResultDeleteArgs<ExtArgs>>): Prisma__TechnicalSEOResultClient<$Result.GetResult<Prisma.$TechnicalSEOResultPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one TechnicalSEOResult.
     * @param {TechnicalSEOResultUpdateArgs} args - Arguments to update one TechnicalSEOResult.
     * @example
     * // Update one TechnicalSEOResult
     * const technicalSEOResult = await prisma.technicalSEOResult.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TechnicalSEOResultUpdateArgs>(args: SelectSubset<T, TechnicalSEOResultUpdateArgs<ExtArgs>>): Prisma__TechnicalSEOResultClient<$Result.GetResult<Prisma.$TechnicalSEOResultPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more TechnicalSEOResults.
     * @param {TechnicalSEOResultDeleteManyArgs} args - Arguments to filter TechnicalSEOResults to delete.
     * @example
     * // Delete a few TechnicalSEOResults
     * const { count } = await prisma.technicalSEOResult.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TechnicalSEOResultDeleteManyArgs>(args?: SelectSubset<T, TechnicalSEOResultDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TechnicalSEOResults.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TechnicalSEOResultUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TechnicalSEOResults
     * const technicalSEOResult = await prisma.technicalSEOResult.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TechnicalSEOResultUpdateManyArgs>(args: SelectSubset<T, TechnicalSEOResultUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TechnicalSEOResults and returns the data updated in the database.
     * @param {TechnicalSEOResultUpdateManyAndReturnArgs} args - Arguments to update many TechnicalSEOResults.
     * @example
     * // Update many TechnicalSEOResults
     * const technicalSEOResult = await prisma.technicalSEOResult.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more TechnicalSEOResults and only return the `id`
     * const technicalSEOResultWithIdOnly = await prisma.technicalSEOResult.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends TechnicalSEOResultUpdateManyAndReturnArgs>(args: SelectSubset<T, TechnicalSEOResultUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TechnicalSEOResultPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one TechnicalSEOResult.
     * @param {TechnicalSEOResultUpsertArgs} args - Arguments to update or create a TechnicalSEOResult.
     * @example
     * // Update or create a TechnicalSEOResult
     * const technicalSEOResult = await prisma.technicalSEOResult.upsert({
     *   create: {
     *     // ... data to create a TechnicalSEOResult
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TechnicalSEOResult we want to update
     *   }
     * })
     */
    upsert<T extends TechnicalSEOResultUpsertArgs>(args: SelectSubset<T, TechnicalSEOResultUpsertArgs<ExtArgs>>): Prisma__TechnicalSEOResultClient<$Result.GetResult<Prisma.$TechnicalSEOResultPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of TechnicalSEOResults.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TechnicalSEOResultCountArgs} args - Arguments to filter TechnicalSEOResults to count.
     * @example
     * // Count the number of TechnicalSEOResults
     * const count = await prisma.technicalSEOResult.count({
     *   where: {
     *     // ... the filter for the TechnicalSEOResults we want to count
     *   }
     * })
    **/
    count<T extends TechnicalSEOResultCountArgs>(
      args?: Subset<T, TechnicalSEOResultCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TechnicalSEOResultCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a TechnicalSEOResult.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TechnicalSEOResultAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TechnicalSEOResultAggregateArgs>(args: Subset<T, TechnicalSEOResultAggregateArgs>): Prisma.PrismaPromise<GetTechnicalSEOResultAggregateType<T>>

    /**
     * Group by TechnicalSEOResult.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TechnicalSEOResultGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TechnicalSEOResultGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TechnicalSEOResultGroupByArgs['orderBy'] }
        : { orderBy?: TechnicalSEOResultGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TechnicalSEOResultGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTechnicalSEOResultGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the TechnicalSEOResult model
   */
  readonly fields: TechnicalSEOResultFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for TechnicalSEOResult.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TechnicalSEOResultClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    audit<T extends AuditDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AuditDefaultArgs<ExtArgs>>): Prisma__AuditClient<$Result.GetResult<Prisma.$AuditPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the TechnicalSEOResult model
   */
  interface TechnicalSEOResultFieldRefs {
    readonly id: FieldRef<"TechnicalSEOResult", 'String'>
    readonly auditId: FieldRef<"TechnicalSEOResult", 'String'>
    readonly checkKey: FieldRef<"TechnicalSEOResult", 'String'>
    readonly checkName: FieldRef<"TechnicalSEOResult", 'String'>
    readonly status: FieldRef<"TechnicalSEOResult", 'CheckStatus'>
    readonly details: FieldRef<"TechnicalSEOResult", 'String'>
    readonly explanation: FieldRef<"TechnicalSEOResult", 'String'>
    readonly recommendation: FieldRef<"TechnicalSEOResult", 'String'>
    readonly createdAt: FieldRef<"TechnicalSEOResult", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * TechnicalSEOResult findUnique
   */
  export type TechnicalSEOResultFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TechnicalSEOResult
     */
    select?: TechnicalSEOResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TechnicalSEOResult
     */
    omit?: TechnicalSEOResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TechnicalSEOResultInclude<ExtArgs> | null
    /**
     * Filter, which TechnicalSEOResult to fetch.
     */
    where: TechnicalSEOResultWhereUniqueInput
  }

  /**
   * TechnicalSEOResult findUniqueOrThrow
   */
  export type TechnicalSEOResultFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TechnicalSEOResult
     */
    select?: TechnicalSEOResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TechnicalSEOResult
     */
    omit?: TechnicalSEOResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TechnicalSEOResultInclude<ExtArgs> | null
    /**
     * Filter, which TechnicalSEOResult to fetch.
     */
    where: TechnicalSEOResultWhereUniqueInput
  }

  /**
   * TechnicalSEOResult findFirst
   */
  export type TechnicalSEOResultFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TechnicalSEOResult
     */
    select?: TechnicalSEOResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TechnicalSEOResult
     */
    omit?: TechnicalSEOResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TechnicalSEOResultInclude<ExtArgs> | null
    /**
     * Filter, which TechnicalSEOResult to fetch.
     */
    where?: TechnicalSEOResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TechnicalSEOResults to fetch.
     */
    orderBy?: TechnicalSEOResultOrderByWithRelationInput | TechnicalSEOResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TechnicalSEOResults.
     */
    cursor?: TechnicalSEOResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TechnicalSEOResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TechnicalSEOResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TechnicalSEOResults.
     */
    distinct?: TechnicalSEOResultScalarFieldEnum | TechnicalSEOResultScalarFieldEnum[]
  }

  /**
   * TechnicalSEOResult findFirstOrThrow
   */
  export type TechnicalSEOResultFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TechnicalSEOResult
     */
    select?: TechnicalSEOResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TechnicalSEOResult
     */
    omit?: TechnicalSEOResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TechnicalSEOResultInclude<ExtArgs> | null
    /**
     * Filter, which TechnicalSEOResult to fetch.
     */
    where?: TechnicalSEOResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TechnicalSEOResults to fetch.
     */
    orderBy?: TechnicalSEOResultOrderByWithRelationInput | TechnicalSEOResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TechnicalSEOResults.
     */
    cursor?: TechnicalSEOResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TechnicalSEOResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TechnicalSEOResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TechnicalSEOResults.
     */
    distinct?: TechnicalSEOResultScalarFieldEnum | TechnicalSEOResultScalarFieldEnum[]
  }

  /**
   * TechnicalSEOResult findMany
   */
  export type TechnicalSEOResultFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TechnicalSEOResult
     */
    select?: TechnicalSEOResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TechnicalSEOResult
     */
    omit?: TechnicalSEOResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TechnicalSEOResultInclude<ExtArgs> | null
    /**
     * Filter, which TechnicalSEOResults to fetch.
     */
    where?: TechnicalSEOResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TechnicalSEOResults to fetch.
     */
    orderBy?: TechnicalSEOResultOrderByWithRelationInput | TechnicalSEOResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing TechnicalSEOResults.
     */
    cursor?: TechnicalSEOResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TechnicalSEOResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TechnicalSEOResults.
     */
    skip?: number
    distinct?: TechnicalSEOResultScalarFieldEnum | TechnicalSEOResultScalarFieldEnum[]
  }

  /**
   * TechnicalSEOResult create
   */
  export type TechnicalSEOResultCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TechnicalSEOResult
     */
    select?: TechnicalSEOResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TechnicalSEOResult
     */
    omit?: TechnicalSEOResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TechnicalSEOResultInclude<ExtArgs> | null
    /**
     * The data needed to create a TechnicalSEOResult.
     */
    data: XOR<TechnicalSEOResultCreateInput, TechnicalSEOResultUncheckedCreateInput>
  }

  /**
   * TechnicalSEOResult createMany
   */
  export type TechnicalSEOResultCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many TechnicalSEOResults.
     */
    data: TechnicalSEOResultCreateManyInput | TechnicalSEOResultCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TechnicalSEOResult createManyAndReturn
   */
  export type TechnicalSEOResultCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TechnicalSEOResult
     */
    select?: TechnicalSEOResultSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TechnicalSEOResult
     */
    omit?: TechnicalSEOResultOmit<ExtArgs> | null
    /**
     * The data used to create many TechnicalSEOResults.
     */
    data: TechnicalSEOResultCreateManyInput | TechnicalSEOResultCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TechnicalSEOResultIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * TechnicalSEOResult update
   */
  export type TechnicalSEOResultUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TechnicalSEOResult
     */
    select?: TechnicalSEOResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TechnicalSEOResult
     */
    omit?: TechnicalSEOResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TechnicalSEOResultInclude<ExtArgs> | null
    /**
     * The data needed to update a TechnicalSEOResult.
     */
    data: XOR<TechnicalSEOResultUpdateInput, TechnicalSEOResultUncheckedUpdateInput>
    /**
     * Choose, which TechnicalSEOResult to update.
     */
    where: TechnicalSEOResultWhereUniqueInput
  }

  /**
   * TechnicalSEOResult updateMany
   */
  export type TechnicalSEOResultUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update TechnicalSEOResults.
     */
    data: XOR<TechnicalSEOResultUpdateManyMutationInput, TechnicalSEOResultUncheckedUpdateManyInput>
    /**
     * Filter which TechnicalSEOResults to update
     */
    where?: TechnicalSEOResultWhereInput
    /**
     * Limit how many TechnicalSEOResults to update.
     */
    limit?: number
  }

  /**
   * TechnicalSEOResult updateManyAndReturn
   */
  export type TechnicalSEOResultUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TechnicalSEOResult
     */
    select?: TechnicalSEOResultSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TechnicalSEOResult
     */
    omit?: TechnicalSEOResultOmit<ExtArgs> | null
    /**
     * The data used to update TechnicalSEOResults.
     */
    data: XOR<TechnicalSEOResultUpdateManyMutationInput, TechnicalSEOResultUncheckedUpdateManyInput>
    /**
     * Filter which TechnicalSEOResults to update
     */
    where?: TechnicalSEOResultWhereInput
    /**
     * Limit how many TechnicalSEOResults to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TechnicalSEOResultIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * TechnicalSEOResult upsert
   */
  export type TechnicalSEOResultUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TechnicalSEOResult
     */
    select?: TechnicalSEOResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TechnicalSEOResult
     */
    omit?: TechnicalSEOResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TechnicalSEOResultInclude<ExtArgs> | null
    /**
     * The filter to search for the TechnicalSEOResult to update in case it exists.
     */
    where: TechnicalSEOResultWhereUniqueInput
    /**
     * In case the TechnicalSEOResult found by the `where` argument doesn't exist, create a new TechnicalSEOResult with this data.
     */
    create: XOR<TechnicalSEOResultCreateInput, TechnicalSEOResultUncheckedCreateInput>
    /**
     * In case the TechnicalSEOResult was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TechnicalSEOResultUpdateInput, TechnicalSEOResultUncheckedUpdateInput>
  }

  /**
   * TechnicalSEOResult delete
   */
  export type TechnicalSEOResultDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TechnicalSEOResult
     */
    select?: TechnicalSEOResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TechnicalSEOResult
     */
    omit?: TechnicalSEOResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TechnicalSEOResultInclude<ExtArgs> | null
    /**
     * Filter which TechnicalSEOResult to delete.
     */
    where: TechnicalSEOResultWhereUniqueInput
  }

  /**
   * TechnicalSEOResult deleteMany
   */
  export type TechnicalSEOResultDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TechnicalSEOResults to delete
     */
    where?: TechnicalSEOResultWhereInput
    /**
     * Limit how many TechnicalSEOResults to delete.
     */
    limit?: number
  }

  /**
   * TechnicalSEOResult without action
   */
  export type TechnicalSEOResultDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TechnicalSEOResult
     */
    select?: TechnicalSEOResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TechnicalSEOResult
     */
    omit?: TechnicalSEOResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TechnicalSEOResultInclude<ExtArgs> | null
  }


  /**
   * Model AccessibilityIssue
   */

  export type AggregateAccessibilityIssue = {
    _count: AccessibilityIssueCountAggregateOutputType | null
    _avg: AccessibilityIssueAvgAggregateOutputType | null
    _sum: AccessibilityIssueSumAggregateOutputType | null
    _min: AccessibilityIssueMinAggregateOutputType | null
    _max: AccessibilityIssueMaxAggregateOutputType | null
  }

  export type AccessibilityIssueAvgAggregateOutputType = {
    nodesCount: number | null
  }

  export type AccessibilityIssueSumAggregateOutputType = {
    nodesCount: number | null
  }

  export type AccessibilityIssueMinAggregateOutputType = {
    id: string | null
    auditId: string | null
    testedUrl: string | null
    ruleId: string | null
    impact: $Enums.IssueSeverity | null
    title: string | null
    description: string | null
    nodesCount: number | null
    recommendation: string | null
    createdAt: Date | null
  }

  export type AccessibilityIssueMaxAggregateOutputType = {
    id: string | null
    auditId: string | null
    testedUrl: string | null
    ruleId: string | null
    impact: $Enums.IssueSeverity | null
    title: string | null
    description: string | null
    nodesCount: number | null
    recommendation: string | null
    createdAt: Date | null
  }

  export type AccessibilityIssueCountAggregateOutputType = {
    id: number
    auditId: number
    testedUrl: number
    ruleId: number
    impact: number
    title: number
    description: number
    affectedElements: number
    nodesCount: number
    recommendation: number
    createdAt: number
    _all: number
  }


  export type AccessibilityIssueAvgAggregateInputType = {
    nodesCount?: true
  }

  export type AccessibilityIssueSumAggregateInputType = {
    nodesCount?: true
  }

  export type AccessibilityIssueMinAggregateInputType = {
    id?: true
    auditId?: true
    testedUrl?: true
    ruleId?: true
    impact?: true
    title?: true
    description?: true
    nodesCount?: true
    recommendation?: true
    createdAt?: true
  }

  export type AccessibilityIssueMaxAggregateInputType = {
    id?: true
    auditId?: true
    testedUrl?: true
    ruleId?: true
    impact?: true
    title?: true
    description?: true
    nodesCount?: true
    recommendation?: true
    createdAt?: true
  }

  export type AccessibilityIssueCountAggregateInputType = {
    id?: true
    auditId?: true
    testedUrl?: true
    ruleId?: true
    impact?: true
    title?: true
    description?: true
    affectedElements?: true
    nodesCount?: true
    recommendation?: true
    createdAt?: true
    _all?: true
  }

  export type AccessibilityIssueAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AccessibilityIssue to aggregate.
     */
    where?: AccessibilityIssueWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AccessibilityIssues to fetch.
     */
    orderBy?: AccessibilityIssueOrderByWithRelationInput | AccessibilityIssueOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AccessibilityIssueWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AccessibilityIssues from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AccessibilityIssues.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AccessibilityIssues
    **/
    _count?: true | AccessibilityIssueCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AccessibilityIssueAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AccessibilityIssueSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AccessibilityIssueMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AccessibilityIssueMaxAggregateInputType
  }

  export type GetAccessibilityIssueAggregateType<T extends AccessibilityIssueAggregateArgs> = {
        [P in keyof T & keyof AggregateAccessibilityIssue]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAccessibilityIssue[P]>
      : GetScalarType<T[P], AggregateAccessibilityIssue[P]>
  }




  export type AccessibilityIssueGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AccessibilityIssueWhereInput
    orderBy?: AccessibilityIssueOrderByWithAggregationInput | AccessibilityIssueOrderByWithAggregationInput[]
    by: AccessibilityIssueScalarFieldEnum[] | AccessibilityIssueScalarFieldEnum
    having?: AccessibilityIssueScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AccessibilityIssueCountAggregateInputType | true
    _avg?: AccessibilityIssueAvgAggregateInputType
    _sum?: AccessibilityIssueSumAggregateInputType
    _min?: AccessibilityIssueMinAggregateInputType
    _max?: AccessibilityIssueMaxAggregateInputType
  }

  export type AccessibilityIssueGroupByOutputType = {
    id: string
    auditId: string
    testedUrl: string
    ruleId: string
    impact: $Enums.IssueSeverity
    title: string
    description: string
    affectedElements: JsonValue
    nodesCount: number
    recommendation: string
    createdAt: Date
    _count: AccessibilityIssueCountAggregateOutputType | null
    _avg: AccessibilityIssueAvgAggregateOutputType | null
    _sum: AccessibilityIssueSumAggregateOutputType | null
    _min: AccessibilityIssueMinAggregateOutputType | null
    _max: AccessibilityIssueMaxAggregateOutputType | null
  }

  type GetAccessibilityIssueGroupByPayload<T extends AccessibilityIssueGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AccessibilityIssueGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AccessibilityIssueGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AccessibilityIssueGroupByOutputType[P]>
            : GetScalarType<T[P], AccessibilityIssueGroupByOutputType[P]>
        }
      >
    >


  export type AccessibilityIssueSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    auditId?: boolean
    testedUrl?: boolean
    ruleId?: boolean
    impact?: boolean
    title?: boolean
    description?: boolean
    affectedElements?: boolean
    nodesCount?: boolean
    recommendation?: boolean
    createdAt?: boolean
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["accessibilityIssue"]>

  export type AccessibilityIssueSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    auditId?: boolean
    testedUrl?: boolean
    ruleId?: boolean
    impact?: boolean
    title?: boolean
    description?: boolean
    affectedElements?: boolean
    nodesCount?: boolean
    recommendation?: boolean
    createdAt?: boolean
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["accessibilityIssue"]>

  export type AccessibilityIssueSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    auditId?: boolean
    testedUrl?: boolean
    ruleId?: boolean
    impact?: boolean
    title?: boolean
    description?: boolean
    affectedElements?: boolean
    nodesCount?: boolean
    recommendation?: boolean
    createdAt?: boolean
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["accessibilityIssue"]>

  export type AccessibilityIssueSelectScalar = {
    id?: boolean
    auditId?: boolean
    testedUrl?: boolean
    ruleId?: boolean
    impact?: boolean
    title?: boolean
    description?: boolean
    affectedElements?: boolean
    nodesCount?: boolean
    recommendation?: boolean
    createdAt?: boolean
  }

  export type AccessibilityIssueOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "auditId" | "testedUrl" | "ruleId" | "impact" | "title" | "description" | "affectedElements" | "nodesCount" | "recommendation" | "createdAt", ExtArgs["result"]["accessibilityIssue"]>
  export type AccessibilityIssueInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }
  export type AccessibilityIssueIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }
  export type AccessibilityIssueIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }

  export type $AccessibilityIssuePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AccessibilityIssue"
    objects: {
      audit: Prisma.$AuditPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      auditId: string
      testedUrl: string
      ruleId: string
      impact: $Enums.IssueSeverity
      title: string
      description: string
      affectedElements: Prisma.JsonValue
      nodesCount: number
      recommendation: string
      createdAt: Date
    }, ExtArgs["result"]["accessibilityIssue"]>
    composites: {}
  }

  type AccessibilityIssueGetPayload<S extends boolean | null | undefined | AccessibilityIssueDefaultArgs> = $Result.GetResult<Prisma.$AccessibilityIssuePayload, S>

  type AccessibilityIssueCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AccessibilityIssueFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AccessibilityIssueCountAggregateInputType | true
    }

  export interface AccessibilityIssueDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AccessibilityIssue'], meta: { name: 'AccessibilityIssue' } }
    /**
     * Find zero or one AccessibilityIssue that matches the filter.
     * @param {AccessibilityIssueFindUniqueArgs} args - Arguments to find a AccessibilityIssue
     * @example
     * // Get one AccessibilityIssue
     * const accessibilityIssue = await prisma.accessibilityIssue.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AccessibilityIssueFindUniqueArgs>(args: SelectSubset<T, AccessibilityIssueFindUniqueArgs<ExtArgs>>): Prisma__AccessibilityIssueClient<$Result.GetResult<Prisma.$AccessibilityIssuePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AccessibilityIssue that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AccessibilityIssueFindUniqueOrThrowArgs} args - Arguments to find a AccessibilityIssue
     * @example
     * // Get one AccessibilityIssue
     * const accessibilityIssue = await prisma.accessibilityIssue.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AccessibilityIssueFindUniqueOrThrowArgs>(args: SelectSubset<T, AccessibilityIssueFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AccessibilityIssueClient<$Result.GetResult<Prisma.$AccessibilityIssuePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AccessibilityIssue that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccessibilityIssueFindFirstArgs} args - Arguments to find a AccessibilityIssue
     * @example
     * // Get one AccessibilityIssue
     * const accessibilityIssue = await prisma.accessibilityIssue.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AccessibilityIssueFindFirstArgs>(args?: SelectSubset<T, AccessibilityIssueFindFirstArgs<ExtArgs>>): Prisma__AccessibilityIssueClient<$Result.GetResult<Prisma.$AccessibilityIssuePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AccessibilityIssue that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccessibilityIssueFindFirstOrThrowArgs} args - Arguments to find a AccessibilityIssue
     * @example
     * // Get one AccessibilityIssue
     * const accessibilityIssue = await prisma.accessibilityIssue.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AccessibilityIssueFindFirstOrThrowArgs>(args?: SelectSubset<T, AccessibilityIssueFindFirstOrThrowArgs<ExtArgs>>): Prisma__AccessibilityIssueClient<$Result.GetResult<Prisma.$AccessibilityIssuePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AccessibilityIssues that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccessibilityIssueFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AccessibilityIssues
     * const accessibilityIssues = await prisma.accessibilityIssue.findMany()
     * 
     * // Get first 10 AccessibilityIssues
     * const accessibilityIssues = await prisma.accessibilityIssue.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const accessibilityIssueWithIdOnly = await prisma.accessibilityIssue.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AccessibilityIssueFindManyArgs>(args?: SelectSubset<T, AccessibilityIssueFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AccessibilityIssuePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AccessibilityIssue.
     * @param {AccessibilityIssueCreateArgs} args - Arguments to create a AccessibilityIssue.
     * @example
     * // Create one AccessibilityIssue
     * const AccessibilityIssue = await prisma.accessibilityIssue.create({
     *   data: {
     *     // ... data to create a AccessibilityIssue
     *   }
     * })
     * 
     */
    create<T extends AccessibilityIssueCreateArgs>(args: SelectSubset<T, AccessibilityIssueCreateArgs<ExtArgs>>): Prisma__AccessibilityIssueClient<$Result.GetResult<Prisma.$AccessibilityIssuePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AccessibilityIssues.
     * @param {AccessibilityIssueCreateManyArgs} args - Arguments to create many AccessibilityIssues.
     * @example
     * // Create many AccessibilityIssues
     * const accessibilityIssue = await prisma.accessibilityIssue.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AccessibilityIssueCreateManyArgs>(args?: SelectSubset<T, AccessibilityIssueCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AccessibilityIssues and returns the data saved in the database.
     * @param {AccessibilityIssueCreateManyAndReturnArgs} args - Arguments to create many AccessibilityIssues.
     * @example
     * // Create many AccessibilityIssues
     * const accessibilityIssue = await prisma.accessibilityIssue.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AccessibilityIssues and only return the `id`
     * const accessibilityIssueWithIdOnly = await prisma.accessibilityIssue.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AccessibilityIssueCreateManyAndReturnArgs>(args?: SelectSubset<T, AccessibilityIssueCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AccessibilityIssuePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a AccessibilityIssue.
     * @param {AccessibilityIssueDeleteArgs} args - Arguments to delete one AccessibilityIssue.
     * @example
     * // Delete one AccessibilityIssue
     * const AccessibilityIssue = await prisma.accessibilityIssue.delete({
     *   where: {
     *     // ... filter to delete one AccessibilityIssue
     *   }
     * })
     * 
     */
    delete<T extends AccessibilityIssueDeleteArgs>(args: SelectSubset<T, AccessibilityIssueDeleteArgs<ExtArgs>>): Prisma__AccessibilityIssueClient<$Result.GetResult<Prisma.$AccessibilityIssuePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AccessibilityIssue.
     * @param {AccessibilityIssueUpdateArgs} args - Arguments to update one AccessibilityIssue.
     * @example
     * // Update one AccessibilityIssue
     * const accessibilityIssue = await prisma.accessibilityIssue.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AccessibilityIssueUpdateArgs>(args: SelectSubset<T, AccessibilityIssueUpdateArgs<ExtArgs>>): Prisma__AccessibilityIssueClient<$Result.GetResult<Prisma.$AccessibilityIssuePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AccessibilityIssues.
     * @param {AccessibilityIssueDeleteManyArgs} args - Arguments to filter AccessibilityIssues to delete.
     * @example
     * // Delete a few AccessibilityIssues
     * const { count } = await prisma.accessibilityIssue.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AccessibilityIssueDeleteManyArgs>(args?: SelectSubset<T, AccessibilityIssueDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AccessibilityIssues.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccessibilityIssueUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AccessibilityIssues
     * const accessibilityIssue = await prisma.accessibilityIssue.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AccessibilityIssueUpdateManyArgs>(args: SelectSubset<T, AccessibilityIssueUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AccessibilityIssues and returns the data updated in the database.
     * @param {AccessibilityIssueUpdateManyAndReturnArgs} args - Arguments to update many AccessibilityIssues.
     * @example
     * // Update many AccessibilityIssues
     * const accessibilityIssue = await prisma.accessibilityIssue.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AccessibilityIssues and only return the `id`
     * const accessibilityIssueWithIdOnly = await prisma.accessibilityIssue.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AccessibilityIssueUpdateManyAndReturnArgs>(args: SelectSubset<T, AccessibilityIssueUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AccessibilityIssuePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one AccessibilityIssue.
     * @param {AccessibilityIssueUpsertArgs} args - Arguments to update or create a AccessibilityIssue.
     * @example
     * // Update or create a AccessibilityIssue
     * const accessibilityIssue = await prisma.accessibilityIssue.upsert({
     *   create: {
     *     // ... data to create a AccessibilityIssue
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AccessibilityIssue we want to update
     *   }
     * })
     */
    upsert<T extends AccessibilityIssueUpsertArgs>(args: SelectSubset<T, AccessibilityIssueUpsertArgs<ExtArgs>>): Prisma__AccessibilityIssueClient<$Result.GetResult<Prisma.$AccessibilityIssuePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AccessibilityIssues.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccessibilityIssueCountArgs} args - Arguments to filter AccessibilityIssues to count.
     * @example
     * // Count the number of AccessibilityIssues
     * const count = await prisma.accessibilityIssue.count({
     *   where: {
     *     // ... the filter for the AccessibilityIssues we want to count
     *   }
     * })
    **/
    count<T extends AccessibilityIssueCountArgs>(
      args?: Subset<T, AccessibilityIssueCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AccessibilityIssueCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AccessibilityIssue.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccessibilityIssueAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AccessibilityIssueAggregateArgs>(args: Subset<T, AccessibilityIssueAggregateArgs>): Prisma.PrismaPromise<GetAccessibilityIssueAggregateType<T>>

    /**
     * Group by AccessibilityIssue.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccessibilityIssueGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AccessibilityIssueGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AccessibilityIssueGroupByArgs['orderBy'] }
        : { orderBy?: AccessibilityIssueGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AccessibilityIssueGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAccessibilityIssueGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AccessibilityIssue model
   */
  readonly fields: AccessibilityIssueFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AccessibilityIssue.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AccessibilityIssueClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    audit<T extends AuditDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AuditDefaultArgs<ExtArgs>>): Prisma__AuditClient<$Result.GetResult<Prisma.$AuditPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the AccessibilityIssue model
   */
  interface AccessibilityIssueFieldRefs {
    readonly id: FieldRef<"AccessibilityIssue", 'String'>
    readonly auditId: FieldRef<"AccessibilityIssue", 'String'>
    readonly testedUrl: FieldRef<"AccessibilityIssue", 'String'>
    readonly ruleId: FieldRef<"AccessibilityIssue", 'String'>
    readonly impact: FieldRef<"AccessibilityIssue", 'IssueSeverity'>
    readonly title: FieldRef<"AccessibilityIssue", 'String'>
    readonly description: FieldRef<"AccessibilityIssue", 'String'>
    readonly affectedElements: FieldRef<"AccessibilityIssue", 'Json'>
    readonly nodesCount: FieldRef<"AccessibilityIssue", 'Int'>
    readonly recommendation: FieldRef<"AccessibilityIssue", 'String'>
    readonly createdAt: FieldRef<"AccessibilityIssue", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AccessibilityIssue findUnique
   */
  export type AccessibilityIssueFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AccessibilityIssue
     */
    select?: AccessibilityIssueSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AccessibilityIssue
     */
    omit?: AccessibilityIssueOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccessibilityIssueInclude<ExtArgs> | null
    /**
     * Filter, which AccessibilityIssue to fetch.
     */
    where: AccessibilityIssueWhereUniqueInput
  }

  /**
   * AccessibilityIssue findUniqueOrThrow
   */
  export type AccessibilityIssueFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AccessibilityIssue
     */
    select?: AccessibilityIssueSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AccessibilityIssue
     */
    omit?: AccessibilityIssueOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccessibilityIssueInclude<ExtArgs> | null
    /**
     * Filter, which AccessibilityIssue to fetch.
     */
    where: AccessibilityIssueWhereUniqueInput
  }

  /**
   * AccessibilityIssue findFirst
   */
  export type AccessibilityIssueFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AccessibilityIssue
     */
    select?: AccessibilityIssueSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AccessibilityIssue
     */
    omit?: AccessibilityIssueOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccessibilityIssueInclude<ExtArgs> | null
    /**
     * Filter, which AccessibilityIssue to fetch.
     */
    where?: AccessibilityIssueWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AccessibilityIssues to fetch.
     */
    orderBy?: AccessibilityIssueOrderByWithRelationInput | AccessibilityIssueOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AccessibilityIssues.
     */
    cursor?: AccessibilityIssueWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AccessibilityIssues from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AccessibilityIssues.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AccessibilityIssues.
     */
    distinct?: AccessibilityIssueScalarFieldEnum | AccessibilityIssueScalarFieldEnum[]
  }

  /**
   * AccessibilityIssue findFirstOrThrow
   */
  export type AccessibilityIssueFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AccessibilityIssue
     */
    select?: AccessibilityIssueSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AccessibilityIssue
     */
    omit?: AccessibilityIssueOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccessibilityIssueInclude<ExtArgs> | null
    /**
     * Filter, which AccessibilityIssue to fetch.
     */
    where?: AccessibilityIssueWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AccessibilityIssues to fetch.
     */
    orderBy?: AccessibilityIssueOrderByWithRelationInput | AccessibilityIssueOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AccessibilityIssues.
     */
    cursor?: AccessibilityIssueWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AccessibilityIssues from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AccessibilityIssues.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AccessibilityIssues.
     */
    distinct?: AccessibilityIssueScalarFieldEnum | AccessibilityIssueScalarFieldEnum[]
  }

  /**
   * AccessibilityIssue findMany
   */
  export type AccessibilityIssueFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AccessibilityIssue
     */
    select?: AccessibilityIssueSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AccessibilityIssue
     */
    omit?: AccessibilityIssueOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccessibilityIssueInclude<ExtArgs> | null
    /**
     * Filter, which AccessibilityIssues to fetch.
     */
    where?: AccessibilityIssueWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AccessibilityIssues to fetch.
     */
    orderBy?: AccessibilityIssueOrderByWithRelationInput | AccessibilityIssueOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AccessibilityIssues.
     */
    cursor?: AccessibilityIssueWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AccessibilityIssues from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AccessibilityIssues.
     */
    skip?: number
    distinct?: AccessibilityIssueScalarFieldEnum | AccessibilityIssueScalarFieldEnum[]
  }

  /**
   * AccessibilityIssue create
   */
  export type AccessibilityIssueCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AccessibilityIssue
     */
    select?: AccessibilityIssueSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AccessibilityIssue
     */
    omit?: AccessibilityIssueOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccessibilityIssueInclude<ExtArgs> | null
    /**
     * The data needed to create a AccessibilityIssue.
     */
    data: XOR<AccessibilityIssueCreateInput, AccessibilityIssueUncheckedCreateInput>
  }

  /**
   * AccessibilityIssue createMany
   */
  export type AccessibilityIssueCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AccessibilityIssues.
     */
    data: AccessibilityIssueCreateManyInput | AccessibilityIssueCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AccessibilityIssue createManyAndReturn
   */
  export type AccessibilityIssueCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AccessibilityIssue
     */
    select?: AccessibilityIssueSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AccessibilityIssue
     */
    omit?: AccessibilityIssueOmit<ExtArgs> | null
    /**
     * The data used to create many AccessibilityIssues.
     */
    data: AccessibilityIssueCreateManyInput | AccessibilityIssueCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccessibilityIssueIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * AccessibilityIssue update
   */
  export type AccessibilityIssueUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AccessibilityIssue
     */
    select?: AccessibilityIssueSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AccessibilityIssue
     */
    omit?: AccessibilityIssueOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccessibilityIssueInclude<ExtArgs> | null
    /**
     * The data needed to update a AccessibilityIssue.
     */
    data: XOR<AccessibilityIssueUpdateInput, AccessibilityIssueUncheckedUpdateInput>
    /**
     * Choose, which AccessibilityIssue to update.
     */
    where: AccessibilityIssueWhereUniqueInput
  }

  /**
   * AccessibilityIssue updateMany
   */
  export type AccessibilityIssueUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AccessibilityIssues.
     */
    data: XOR<AccessibilityIssueUpdateManyMutationInput, AccessibilityIssueUncheckedUpdateManyInput>
    /**
     * Filter which AccessibilityIssues to update
     */
    where?: AccessibilityIssueWhereInput
    /**
     * Limit how many AccessibilityIssues to update.
     */
    limit?: number
  }

  /**
   * AccessibilityIssue updateManyAndReturn
   */
  export type AccessibilityIssueUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AccessibilityIssue
     */
    select?: AccessibilityIssueSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AccessibilityIssue
     */
    omit?: AccessibilityIssueOmit<ExtArgs> | null
    /**
     * The data used to update AccessibilityIssues.
     */
    data: XOR<AccessibilityIssueUpdateManyMutationInput, AccessibilityIssueUncheckedUpdateManyInput>
    /**
     * Filter which AccessibilityIssues to update
     */
    where?: AccessibilityIssueWhereInput
    /**
     * Limit how many AccessibilityIssues to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccessibilityIssueIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * AccessibilityIssue upsert
   */
  export type AccessibilityIssueUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AccessibilityIssue
     */
    select?: AccessibilityIssueSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AccessibilityIssue
     */
    omit?: AccessibilityIssueOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccessibilityIssueInclude<ExtArgs> | null
    /**
     * The filter to search for the AccessibilityIssue to update in case it exists.
     */
    where: AccessibilityIssueWhereUniqueInput
    /**
     * In case the AccessibilityIssue found by the `where` argument doesn't exist, create a new AccessibilityIssue with this data.
     */
    create: XOR<AccessibilityIssueCreateInput, AccessibilityIssueUncheckedCreateInput>
    /**
     * In case the AccessibilityIssue was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AccessibilityIssueUpdateInput, AccessibilityIssueUncheckedUpdateInput>
  }

  /**
   * AccessibilityIssue delete
   */
  export type AccessibilityIssueDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AccessibilityIssue
     */
    select?: AccessibilityIssueSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AccessibilityIssue
     */
    omit?: AccessibilityIssueOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccessibilityIssueInclude<ExtArgs> | null
    /**
     * Filter which AccessibilityIssue to delete.
     */
    where: AccessibilityIssueWhereUniqueInput
  }

  /**
   * AccessibilityIssue deleteMany
   */
  export type AccessibilityIssueDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AccessibilityIssues to delete
     */
    where?: AccessibilityIssueWhereInput
    /**
     * Limit how many AccessibilityIssues to delete.
     */
    limit?: number
  }

  /**
   * AccessibilityIssue without action
   */
  export type AccessibilityIssueDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AccessibilityIssue
     */
    select?: AccessibilityIssueSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AccessibilityIssue
     */
    omit?: AccessibilityIssueOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccessibilityIssueInclude<ExtArgs> | null
  }


  /**
   * Model AuditHistory
   */

  export type AggregateAuditHistory = {
    _count: AuditHistoryCountAggregateOutputType | null
    _avg: AuditHistoryAvgAggregateOutputType | null
    _sum: AuditHistorySumAggregateOutputType | null
    _min: AuditHistoryMinAggregateOutputType | null
    _max: AuditHistoryMaxAggregateOutputType | null
  }

  export type AuditHistoryAvgAggregateOutputType = {
    overallScore: number | null
    seoScore: number | null
    performanceScore: number | null
    technicalSeoScore: number | null
    accessibilityScore: number | null
    linkHealthScore: number | null
    pagesCrawled: number | null
    totalIssues: number | null
  }

  export type AuditHistorySumAggregateOutputType = {
    overallScore: number | null
    seoScore: number | null
    performanceScore: number | null
    technicalSeoScore: number | null
    accessibilityScore: number | null
    linkHealthScore: number | null
    pagesCrawled: number | null
    totalIssues: number | null
  }

  export type AuditHistoryMinAggregateOutputType = {
    id: string | null
    websiteId: string | null
    auditId: string | null
    overallScore: number | null
    seoScore: number | null
    performanceScore: number | null
    technicalSeoScore: number | null
    accessibilityScore: number | null
    linkHealthScore: number | null
    pagesCrawled: number | null
    totalIssues: number | null
    recordedAt: Date | null
  }

  export type AuditHistoryMaxAggregateOutputType = {
    id: string | null
    websiteId: string | null
    auditId: string | null
    overallScore: number | null
    seoScore: number | null
    performanceScore: number | null
    technicalSeoScore: number | null
    accessibilityScore: number | null
    linkHealthScore: number | null
    pagesCrawled: number | null
    totalIssues: number | null
    recordedAt: Date | null
  }

  export type AuditHistoryCountAggregateOutputType = {
    id: number
    websiteId: number
    auditId: number
    overallScore: number
    seoScore: number
    performanceScore: number
    technicalSeoScore: number
    accessibilityScore: number
    linkHealthScore: number
    pagesCrawled: number
    totalIssues: number
    recordedAt: number
    _all: number
  }


  export type AuditHistoryAvgAggregateInputType = {
    overallScore?: true
    seoScore?: true
    performanceScore?: true
    technicalSeoScore?: true
    accessibilityScore?: true
    linkHealthScore?: true
    pagesCrawled?: true
    totalIssues?: true
  }

  export type AuditHistorySumAggregateInputType = {
    overallScore?: true
    seoScore?: true
    performanceScore?: true
    technicalSeoScore?: true
    accessibilityScore?: true
    linkHealthScore?: true
    pagesCrawled?: true
    totalIssues?: true
  }

  export type AuditHistoryMinAggregateInputType = {
    id?: true
    websiteId?: true
    auditId?: true
    overallScore?: true
    seoScore?: true
    performanceScore?: true
    technicalSeoScore?: true
    accessibilityScore?: true
    linkHealthScore?: true
    pagesCrawled?: true
    totalIssues?: true
    recordedAt?: true
  }

  export type AuditHistoryMaxAggregateInputType = {
    id?: true
    websiteId?: true
    auditId?: true
    overallScore?: true
    seoScore?: true
    performanceScore?: true
    technicalSeoScore?: true
    accessibilityScore?: true
    linkHealthScore?: true
    pagesCrawled?: true
    totalIssues?: true
    recordedAt?: true
  }

  export type AuditHistoryCountAggregateInputType = {
    id?: true
    websiteId?: true
    auditId?: true
    overallScore?: true
    seoScore?: true
    performanceScore?: true
    technicalSeoScore?: true
    accessibilityScore?: true
    linkHealthScore?: true
    pagesCrawled?: true
    totalIssues?: true
    recordedAt?: true
    _all?: true
  }

  export type AuditHistoryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AuditHistory to aggregate.
     */
    where?: AuditHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditHistories to fetch.
     */
    orderBy?: AuditHistoryOrderByWithRelationInput | AuditHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AuditHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditHistories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AuditHistories
    **/
    _count?: true | AuditHistoryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AuditHistoryAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AuditHistorySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AuditHistoryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AuditHistoryMaxAggregateInputType
  }

  export type GetAuditHistoryAggregateType<T extends AuditHistoryAggregateArgs> = {
        [P in keyof T & keyof AggregateAuditHistory]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAuditHistory[P]>
      : GetScalarType<T[P], AggregateAuditHistory[P]>
  }




  export type AuditHistoryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AuditHistoryWhereInput
    orderBy?: AuditHistoryOrderByWithAggregationInput | AuditHistoryOrderByWithAggregationInput[]
    by: AuditHistoryScalarFieldEnum[] | AuditHistoryScalarFieldEnum
    having?: AuditHistoryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AuditHistoryCountAggregateInputType | true
    _avg?: AuditHistoryAvgAggregateInputType
    _sum?: AuditHistorySumAggregateInputType
    _min?: AuditHistoryMinAggregateInputType
    _max?: AuditHistoryMaxAggregateInputType
  }

  export type AuditHistoryGroupByOutputType = {
    id: string
    websiteId: string
    auditId: string
    overallScore: number
    seoScore: number
    performanceScore: number
    technicalSeoScore: number
    accessibilityScore: number
    linkHealthScore: number
    pagesCrawled: number
    totalIssues: number
    recordedAt: Date
    _count: AuditHistoryCountAggregateOutputType | null
    _avg: AuditHistoryAvgAggregateOutputType | null
    _sum: AuditHistorySumAggregateOutputType | null
    _min: AuditHistoryMinAggregateOutputType | null
    _max: AuditHistoryMaxAggregateOutputType | null
  }

  type GetAuditHistoryGroupByPayload<T extends AuditHistoryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AuditHistoryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AuditHistoryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AuditHistoryGroupByOutputType[P]>
            : GetScalarType<T[P], AuditHistoryGroupByOutputType[P]>
        }
      >
    >


  export type AuditHistorySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    websiteId?: boolean
    auditId?: boolean
    overallScore?: boolean
    seoScore?: boolean
    performanceScore?: boolean
    technicalSeoScore?: boolean
    accessibilityScore?: boolean
    linkHealthScore?: boolean
    pagesCrawled?: boolean
    totalIssues?: boolean
    recordedAt?: boolean
    website?: boolean | WebsiteDefaultArgs<ExtArgs>
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["auditHistory"]>

  export type AuditHistorySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    websiteId?: boolean
    auditId?: boolean
    overallScore?: boolean
    seoScore?: boolean
    performanceScore?: boolean
    technicalSeoScore?: boolean
    accessibilityScore?: boolean
    linkHealthScore?: boolean
    pagesCrawled?: boolean
    totalIssues?: boolean
    recordedAt?: boolean
    website?: boolean | WebsiteDefaultArgs<ExtArgs>
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["auditHistory"]>

  export type AuditHistorySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    websiteId?: boolean
    auditId?: boolean
    overallScore?: boolean
    seoScore?: boolean
    performanceScore?: boolean
    technicalSeoScore?: boolean
    accessibilityScore?: boolean
    linkHealthScore?: boolean
    pagesCrawled?: boolean
    totalIssues?: boolean
    recordedAt?: boolean
    website?: boolean | WebsiteDefaultArgs<ExtArgs>
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["auditHistory"]>

  export type AuditHistorySelectScalar = {
    id?: boolean
    websiteId?: boolean
    auditId?: boolean
    overallScore?: boolean
    seoScore?: boolean
    performanceScore?: boolean
    technicalSeoScore?: boolean
    accessibilityScore?: boolean
    linkHealthScore?: boolean
    pagesCrawled?: boolean
    totalIssues?: boolean
    recordedAt?: boolean
  }

  export type AuditHistoryOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "websiteId" | "auditId" | "overallScore" | "seoScore" | "performanceScore" | "technicalSeoScore" | "accessibilityScore" | "linkHealthScore" | "pagesCrawled" | "totalIssues" | "recordedAt", ExtArgs["result"]["auditHistory"]>
  export type AuditHistoryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    website?: boolean | WebsiteDefaultArgs<ExtArgs>
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }
  export type AuditHistoryIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    website?: boolean | WebsiteDefaultArgs<ExtArgs>
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }
  export type AuditHistoryIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    website?: boolean | WebsiteDefaultArgs<ExtArgs>
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }

  export type $AuditHistoryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AuditHistory"
    objects: {
      website: Prisma.$WebsitePayload<ExtArgs>
      audit: Prisma.$AuditPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      websiteId: string
      auditId: string
      overallScore: number
      seoScore: number
      performanceScore: number
      technicalSeoScore: number
      accessibilityScore: number
      linkHealthScore: number
      pagesCrawled: number
      totalIssues: number
      recordedAt: Date
    }, ExtArgs["result"]["auditHistory"]>
    composites: {}
  }

  type AuditHistoryGetPayload<S extends boolean | null | undefined | AuditHistoryDefaultArgs> = $Result.GetResult<Prisma.$AuditHistoryPayload, S>

  type AuditHistoryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AuditHistoryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AuditHistoryCountAggregateInputType | true
    }

  export interface AuditHistoryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AuditHistory'], meta: { name: 'AuditHistory' } }
    /**
     * Find zero or one AuditHistory that matches the filter.
     * @param {AuditHistoryFindUniqueArgs} args - Arguments to find a AuditHistory
     * @example
     * // Get one AuditHistory
     * const auditHistory = await prisma.auditHistory.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AuditHistoryFindUniqueArgs>(args: SelectSubset<T, AuditHistoryFindUniqueArgs<ExtArgs>>): Prisma__AuditHistoryClient<$Result.GetResult<Prisma.$AuditHistoryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AuditHistory that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AuditHistoryFindUniqueOrThrowArgs} args - Arguments to find a AuditHistory
     * @example
     * // Get one AuditHistory
     * const auditHistory = await prisma.auditHistory.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AuditHistoryFindUniqueOrThrowArgs>(args: SelectSubset<T, AuditHistoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AuditHistoryClient<$Result.GetResult<Prisma.$AuditHistoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AuditHistory that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditHistoryFindFirstArgs} args - Arguments to find a AuditHistory
     * @example
     * // Get one AuditHistory
     * const auditHistory = await prisma.auditHistory.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AuditHistoryFindFirstArgs>(args?: SelectSubset<T, AuditHistoryFindFirstArgs<ExtArgs>>): Prisma__AuditHistoryClient<$Result.GetResult<Prisma.$AuditHistoryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AuditHistory that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditHistoryFindFirstOrThrowArgs} args - Arguments to find a AuditHistory
     * @example
     * // Get one AuditHistory
     * const auditHistory = await prisma.auditHistory.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AuditHistoryFindFirstOrThrowArgs>(args?: SelectSubset<T, AuditHistoryFindFirstOrThrowArgs<ExtArgs>>): Prisma__AuditHistoryClient<$Result.GetResult<Prisma.$AuditHistoryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AuditHistories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditHistoryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AuditHistories
     * const auditHistories = await prisma.auditHistory.findMany()
     * 
     * // Get first 10 AuditHistories
     * const auditHistories = await prisma.auditHistory.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const auditHistoryWithIdOnly = await prisma.auditHistory.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AuditHistoryFindManyArgs>(args?: SelectSubset<T, AuditHistoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditHistoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AuditHistory.
     * @param {AuditHistoryCreateArgs} args - Arguments to create a AuditHistory.
     * @example
     * // Create one AuditHistory
     * const AuditHistory = await prisma.auditHistory.create({
     *   data: {
     *     // ... data to create a AuditHistory
     *   }
     * })
     * 
     */
    create<T extends AuditHistoryCreateArgs>(args: SelectSubset<T, AuditHistoryCreateArgs<ExtArgs>>): Prisma__AuditHistoryClient<$Result.GetResult<Prisma.$AuditHistoryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AuditHistories.
     * @param {AuditHistoryCreateManyArgs} args - Arguments to create many AuditHistories.
     * @example
     * // Create many AuditHistories
     * const auditHistory = await prisma.auditHistory.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AuditHistoryCreateManyArgs>(args?: SelectSubset<T, AuditHistoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AuditHistories and returns the data saved in the database.
     * @param {AuditHistoryCreateManyAndReturnArgs} args - Arguments to create many AuditHistories.
     * @example
     * // Create many AuditHistories
     * const auditHistory = await prisma.auditHistory.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AuditHistories and only return the `id`
     * const auditHistoryWithIdOnly = await prisma.auditHistory.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AuditHistoryCreateManyAndReturnArgs>(args?: SelectSubset<T, AuditHistoryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditHistoryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a AuditHistory.
     * @param {AuditHistoryDeleteArgs} args - Arguments to delete one AuditHistory.
     * @example
     * // Delete one AuditHistory
     * const AuditHistory = await prisma.auditHistory.delete({
     *   where: {
     *     // ... filter to delete one AuditHistory
     *   }
     * })
     * 
     */
    delete<T extends AuditHistoryDeleteArgs>(args: SelectSubset<T, AuditHistoryDeleteArgs<ExtArgs>>): Prisma__AuditHistoryClient<$Result.GetResult<Prisma.$AuditHistoryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AuditHistory.
     * @param {AuditHistoryUpdateArgs} args - Arguments to update one AuditHistory.
     * @example
     * // Update one AuditHistory
     * const auditHistory = await prisma.auditHistory.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AuditHistoryUpdateArgs>(args: SelectSubset<T, AuditHistoryUpdateArgs<ExtArgs>>): Prisma__AuditHistoryClient<$Result.GetResult<Prisma.$AuditHistoryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AuditHistories.
     * @param {AuditHistoryDeleteManyArgs} args - Arguments to filter AuditHistories to delete.
     * @example
     * // Delete a few AuditHistories
     * const { count } = await prisma.auditHistory.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AuditHistoryDeleteManyArgs>(args?: SelectSubset<T, AuditHistoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AuditHistories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditHistoryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AuditHistories
     * const auditHistory = await prisma.auditHistory.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AuditHistoryUpdateManyArgs>(args: SelectSubset<T, AuditHistoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AuditHistories and returns the data updated in the database.
     * @param {AuditHistoryUpdateManyAndReturnArgs} args - Arguments to update many AuditHistories.
     * @example
     * // Update many AuditHistories
     * const auditHistory = await prisma.auditHistory.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AuditHistories and only return the `id`
     * const auditHistoryWithIdOnly = await prisma.auditHistory.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AuditHistoryUpdateManyAndReturnArgs>(args: SelectSubset<T, AuditHistoryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditHistoryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one AuditHistory.
     * @param {AuditHistoryUpsertArgs} args - Arguments to update or create a AuditHistory.
     * @example
     * // Update or create a AuditHistory
     * const auditHistory = await prisma.auditHistory.upsert({
     *   create: {
     *     // ... data to create a AuditHistory
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AuditHistory we want to update
     *   }
     * })
     */
    upsert<T extends AuditHistoryUpsertArgs>(args: SelectSubset<T, AuditHistoryUpsertArgs<ExtArgs>>): Prisma__AuditHistoryClient<$Result.GetResult<Prisma.$AuditHistoryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AuditHistories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditHistoryCountArgs} args - Arguments to filter AuditHistories to count.
     * @example
     * // Count the number of AuditHistories
     * const count = await prisma.auditHistory.count({
     *   where: {
     *     // ... the filter for the AuditHistories we want to count
     *   }
     * })
    **/
    count<T extends AuditHistoryCountArgs>(
      args?: Subset<T, AuditHistoryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AuditHistoryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AuditHistory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditHistoryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AuditHistoryAggregateArgs>(args: Subset<T, AuditHistoryAggregateArgs>): Prisma.PrismaPromise<GetAuditHistoryAggregateType<T>>

    /**
     * Group by AuditHistory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditHistoryGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AuditHistoryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AuditHistoryGroupByArgs['orderBy'] }
        : { orderBy?: AuditHistoryGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AuditHistoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAuditHistoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AuditHistory model
   */
  readonly fields: AuditHistoryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AuditHistory.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AuditHistoryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    website<T extends WebsiteDefaultArgs<ExtArgs> = {}>(args?: Subset<T, WebsiteDefaultArgs<ExtArgs>>): Prisma__WebsiteClient<$Result.GetResult<Prisma.$WebsitePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    audit<T extends AuditDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AuditDefaultArgs<ExtArgs>>): Prisma__AuditClient<$Result.GetResult<Prisma.$AuditPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the AuditHistory model
   */
  interface AuditHistoryFieldRefs {
    readonly id: FieldRef<"AuditHistory", 'String'>
    readonly websiteId: FieldRef<"AuditHistory", 'String'>
    readonly auditId: FieldRef<"AuditHistory", 'String'>
    readonly overallScore: FieldRef<"AuditHistory", 'Float'>
    readonly seoScore: FieldRef<"AuditHistory", 'Float'>
    readonly performanceScore: FieldRef<"AuditHistory", 'Float'>
    readonly technicalSeoScore: FieldRef<"AuditHistory", 'Float'>
    readonly accessibilityScore: FieldRef<"AuditHistory", 'Float'>
    readonly linkHealthScore: FieldRef<"AuditHistory", 'Float'>
    readonly pagesCrawled: FieldRef<"AuditHistory", 'Int'>
    readonly totalIssues: FieldRef<"AuditHistory", 'Int'>
    readonly recordedAt: FieldRef<"AuditHistory", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AuditHistory findUnique
   */
  export type AuditHistoryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditHistory
     */
    select?: AuditHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditHistory
     */
    omit?: AuditHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditHistoryInclude<ExtArgs> | null
    /**
     * Filter, which AuditHistory to fetch.
     */
    where: AuditHistoryWhereUniqueInput
  }

  /**
   * AuditHistory findUniqueOrThrow
   */
  export type AuditHistoryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditHistory
     */
    select?: AuditHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditHistory
     */
    omit?: AuditHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditHistoryInclude<ExtArgs> | null
    /**
     * Filter, which AuditHistory to fetch.
     */
    where: AuditHistoryWhereUniqueInput
  }

  /**
   * AuditHistory findFirst
   */
  export type AuditHistoryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditHistory
     */
    select?: AuditHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditHistory
     */
    omit?: AuditHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditHistoryInclude<ExtArgs> | null
    /**
     * Filter, which AuditHistory to fetch.
     */
    where?: AuditHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditHistories to fetch.
     */
    orderBy?: AuditHistoryOrderByWithRelationInput | AuditHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AuditHistories.
     */
    cursor?: AuditHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditHistories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AuditHistories.
     */
    distinct?: AuditHistoryScalarFieldEnum | AuditHistoryScalarFieldEnum[]
  }

  /**
   * AuditHistory findFirstOrThrow
   */
  export type AuditHistoryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditHistory
     */
    select?: AuditHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditHistory
     */
    omit?: AuditHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditHistoryInclude<ExtArgs> | null
    /**
     * Filter, which AuditHistory to fetch.
     */
    where?: AuditHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditHistories to fetch.
     */
    orderBy?: AuditHistoryOrderByWithRelationInput | AuditHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AuditHistories.
     */
    cursor?: AuditHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditHistories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AuditHistories.
     */
    distinct?: AuditHistoryScalarFieldEnum | AuditHistoryScalarFieldEnum[]
  }

  /**
   * AuditHistory findMany
   */
  export type AuditHistoryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditHistory
     */
    select?: AuditHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditHistory
     */
    omit?: AuditHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditHistoryInclude<ExtArgs> | null
    /**
     * Filter, which AuditHistories to fetch.
     */
    where?: AuditHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditHistories to fetch.
     */
    orderBy?: AuditHistoryOrderByWithRelationInput | AuditHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AuditHistories.
     */
    cursor?: AuditHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditHistories.
     */
    skip?: number
    distinct?: AuditHistoryScalarFieldEnum | AuditHistoryScalarFieldEnum[]
  }

  /**
   * AuditHistory create
   */
  export type AuditHistoryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditHistory
     */
    select?: AuditHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditHistory
     */
    omit?: AuditHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditHistoryInclude<ExtArgs> | null
    /**
     * The data needed to create a AuditHistory.
     */
    data: XOR<AuditHistoryCreateInput, AuditHistoryUncheckedCreateInput>
  }

  /**
   * AuditHistory createMany
   */
  export type AuditHistoryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AuditHistories.
     */
    data: AuditHistoryCreateManyInput | AuditHistoryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AuditHistory createManyAndReturn
   */
  export type AuditHistoryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditHistory
     */
    select?: AuditHistorySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AuditHistory
     */
    omit?: AuditHistoryOmit<ExtArgs> | null
    /**
     * The data used to create many AuditHistories.
     */
    data: AuditHistoryCreateManyInput | AuditHistoryCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditHistoryIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * AuditHistory update
   */
  export type AuditHistoryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditHistory
     */
    select?: AuditHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditHistory
     */
    omit?: AuditHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditHistoryInclude<ExtArgs> | null
    /**
     * The data needed to update a AuditHistory.
     */
    data: XOR<AuditHistoryUpdateInput, AuditHistoryUncheckedUpdateInput>
    /**
     * Choose, which AuditHistory to update.
     */
    where: AuditHistoryWhereUniqueInput
  }

  /**
   * AuditHistory updateMany
   */
  export type AuditHistoryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AuditHistories.
     */
    data: XOR<AuditHistoryUpdateManyMutationInput, AuditHistoryUncheckedUpdateManyInput>
    /**
     * Filter which AuditHistories to update
     */
    where?: AuditHistoryWhereInput
    /**
     * Limit how many AuditHistories to update.
     */
    limit?: number
  }

  /**
   * AuditHistory updateManyAndReturn
   */
  export type AuditHistoryUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditHistory
     */
    select?: AuditHistorySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AuditHistory
     */
    omit?: AuditHistoryOmit<ExtArgs> | null
    /**
     * The data used to update AuditHistories.
     */
    data: XOR<AuditHistoryUpdateManyMutationInput, AuditHistoryUncheckedUpdateManyInput>
    /**
     * Filter which AuditHistories to update
     */
    where?: AuditHistoryWhereInput
    /**
     * Limit how many AuditHistories to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditHistoryIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * AuditHistory upsert
   */
  export type AuditHistoryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditHistory
     */
    select?: AuditHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditHistory
     */
    omit?: AuditHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditHistoryInclude<ExtArgs> | null
    /**
     * The filter to search for the AuditHistory to update in case it exists.
     */
    where: AuditHistoryWhereUniqueInput
    /**
     * In case the AuditHistory found by the `where` argument doesn't exist, create a new AuditHistory with this data.
     */
    create: XOR<AuditHistoryCreateInput, AuditHistoryUncheckedCreateInput>
    /**
     * In case the AuditHistory was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AuditHistoryUpdateInput, AuditHistoryUncheckedUpdateInput>
  }

  /**
   * AuditHistory delete
   */
  export type AuditHistoryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditHistory
     */
    select?: AuditHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditHistory
     */
    omit?: AuditHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditHistoryInclude<ExtArgs> | null
    /**
     * Filter which AuditHistory to delete.
     */
    where: AuditHistoryWhereUniqueInput
  }

  /**
   * AuditHistory deleteMany
   */
  export type AuditHistoryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AuditHistories to delete
     */
    where?: AuditHistoryWhereInput
    /**
     * Limit how many AuditHistories to delete.
     */
    limit?: number
  }

  /**
   * AuditHistory without action
   */
  export type AuditHistoryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditHistory
     */
    select?: AuditHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditHistory
     */
    omit?: AuditHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditHistoryInclude<ExtArgs> | null
  }


  /**
   * Model Report
   */

  export type AggregateReport = {
    _count: ReportCountAggregateOutputType | null
    _min: ReportMinAggregateOutputType | null
    _max: ReportMaxAggregateOutputType | null
  }

  export type ReportMinAggregateOutputType = {
    id: string | null
    auditId: string | null
    shareToken: string | null
    isPublic: boolean | null
    expiresAt: Date | null
    createdAt: Date | null
  }

  export type ReportMaxAggregateOutputType = {
    id: string | null
    auditId: string | null
    shareToken: string | null
    isPublic: boolean | null
    expiresAt: Date | null
    createdAt: Date | null
  }

  export type ReportCountAggregateOutputType = {
    id: number
    auditId: number
    shareToken: number
    isPublic: number
    expiresAt: number
    summaryJson: number
    createdAt: number
    _all: number
  }


  export type ReportMinAggregateInputType = {
    id?: true
    auditId?: true
    shareToken?: true
    isPublic?: true
    expiresAt?: true
    createdAt?: true
  }

  export type ReportMaxAggregateInputType = {
    id?: true
    auditId?: true
    shareToken?: true
    isPublic?: true
    expiresAt?: true
    createdAt?: true
  }

  export type ReportCountAggregateInputType = {
    id?: true
    auditId?: true
    shareToken?: true
    isPublic?: true
    expiresAt?: true
    summaryJson?: true
    createdAt?: true
    _all?: true
  }

  export type ReportAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Report to aggregate.
     */
    where?: ReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reports to fetch.
     */
    orderBy?: ReportOrderByWithRelationInput | ReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Reports
    **/
    _count?: true | ReportCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ReportMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ReportMaxAggregateInputType
  }

  export type GetReportAggregateType<T extends ReportAggregateArgs> = {
        [P in keyof T & keyof AggregateReport]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateReport[P]>
      : GetScalarType<T[P], AggregateReport[P]>
  }




  export type ReportGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ReportWhereInput
    orderBy?: ReportOrderByWithAggregationInput | ReportOrderByWithAggregationInput[]
    by: ReportScalarFieldEnum[] | ReportScalarFieldEnum
    having?: ReportScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ReportCountAggregateInputType | true
    _min?: ReportMinAggregateInputType
    _max?: ReportMaxAggregateInputType
  }

  export type ReportGroupByOutputType = {
    id: string
    auditId: string
    shareToken: string
    isPublic: boolean
    expiresAt: Date | null
    summaryJson: JsonValue
    createdAt: Date
    _count: ReportCountAggregateOutputType | null
    _min: ReportMinAggregateOutputType | null
    _max: ReportMaxAggregateOutputType | null
  }

  type GetReportGroupByPayload<T extends ReportGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ReportGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ReportGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ReportGroupByOutputType[P]>
            : GetScalarType<T[P], ReportGroupByOutputType[P]>
        }
      >
    >


  export type ReportSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    auditId?: boolean
    shareToken?: boolean
    isPublic?: boolean
    expiresAt?: boolean
    summaryJson?: boolean
    createdAt?: boolean
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["report"]>

  export type ReportSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    auditId?: boolean
    shareToken?: boolean
    isPublic?: boolean
    expiresAt?: boolean
    summaryJson?: boolean
    createdAt?: boolean
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["report"]>

  export type ReportSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    auditId?: boolean
    shareToken?: boolean
    isPublic?: boolean
    expiresAt?: boolean
    summaryJson?: boolean
    createdAt?: boolean
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["report"]>

  export type ReportSelectScalar = {
    id?: boolean
    auditId?: boolean
    shareToken?: boolean
    isPublic?: boolean
    expiresAt?: boolean
    summaryJson?: boolean
    createdAt?: boolean
  }

  export type ReportOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "auditId" | "shareToken" | "isPublic" | "expiresAt" | "summaryJson" | "createdAt", ExtArgs["result"]["report"]>
  export type ReportInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }
  export type ReportIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }
  export type ReportIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    audit?: boolean | AuditDefaultArgs<ExtArgs>
  }

  export type $ReportPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Report"
    objects: {
      audit: Prisma.$AuditPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      auditId: string
      shareToken: string
      isPublic: boolean
      expiresAt: Date | null
      summaryJson: Prisma.JsonValue
      createdAt: Date
    }, ExtArgs["result"]["report"]>
    composites: {}
  }

  type ReportGetPayload<S extends boolean | null | undefined | ReportDefaultArgs> = $Result.GetResult<Prisma.$ReportPayload, S>

  type ReportCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ReportFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ReportCountAggregateInputType | true
    }

  export interface ReportDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Report'], meta: { name: 'Report' } }
    /**
     * Find zero or one Report that matches the filter.
     * @param {ReportFindUniqueArgs} args - Arguments to find a Report
     * @example
     * // Get one Report
     * const report = await prisma.report.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ReportFindUniqueArgs>(args: SelectSubset<T, ReportFindUniqueArgs<ExtArgs>>): Prisma__ReportClient<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Report that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ReportFindUniqueOrThrowArgs} args - Arguments to find a Report
     * @example
     * // Get one Report
     * const report = await prisma.report.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ReportFindUniqueOrThrowArgs>(args: SelectSubset<T, ReportFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ReportClient<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Report that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportFindFirstArgs} args - Arguments to find a Report
     * @example
     * // Get one Report
     * const report = await prisma.report.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ReportFindFirstArgs>(args?: SelectSubset<T, ReportFindFirstArgs<ExtArgs>>): Prisma__ReportClient<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Report that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportFindFirstOrThrowArgs} args - Arguments to find a Report
     * @example
     * // Get one Report
     * const report = await prisma.report.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ReportFindFirstOrThrowArgs>(args?: SelectSubset<T, ReportFindFirstOrThrowArgs<ExtArgs>>): Prisma__ReportClient<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Reports that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Reports
     * const reports = await prisma.report.findMany()
     * 
     * // Get first 10 Reports
     * const reports = await prisma.report.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const reportWithIdOnly = await prisma.report.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ReportFindManyArgs>(args?: SelectSubset<T, ReportFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Report.
     * @param {ReportCreateArgs} args - Arguments to create a Report.
     * @example
     * // Create one Report
     * const Report = await prisma.report.create({
     *   data: {
     *     // ... data to create a Report
     *   }
     * })
     * 
     */
    create<T extends ReportCreateArgs>(args: SelectSubset<T, ReportCreateArgs<ExtArgs>>): Prisma__ReportClient<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Reports.
     * @param {ReportCreateManyArgs} args - Arguments to create many Reports.
     * @example
     * // Create many Reports
     * const report = await prisma.report.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ReportCreateManyArgs>(args?: SelectSubset<T, ReportCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Reports and returns the data saved in the database.
     * @param {ReportCreateManyAndReturnArgs} args - Arguments to create many Reports.
     * @example
     * // Create many Reports
     * const report = await prisma.report.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Reports and only return the `id`
     * const reportWithIdOnly = await prisma.report.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ReportCreateManyAndReturnArgs>(args?: SelectSubset<T, ReportCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Report.
     * @param {ReportDeleteArgs} args - Arguments to delete one Report.
     * @example
     * // Delete one Report
     * const Report = await prisma.report.delete({
     *   where: {
     *     // ... filter to delete one Report
     *   }
     * })
     * 
     */
    delete<T extends ReportDeleteArgs>(args: SelectSubset<T, ReportDeleteArgs<ExtArgs>>): Prisma__ReportClient<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Report.
     * @param {ReportUpdateArgs} args - Arguments to update one Report.
     * @example
     * // Update one Report
     * const report = await prisma.report.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ReportUpdateArgs>(args: SelectSubset<T, ReportUpdateArgs<ExtArgs>>): Prisma__ReportClient<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Reports.
     * @param {ReportDeleteManyArgs} args - Arguments to filter Reports to delete.
     * @example
     * // Delete a few Reports
     * const { count } = await prisma.report.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ReportDeleteManyArgs>(args?: SelectSubset<T, ReportDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Reports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Reports
     * const report = await prisma.report.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ReportUpdateManyArgs>(args: SelectSubset<T, ReportUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Reports and returns the data updated in the database.
     * @param {ReportUpdateManyAndReturnArgs} args - Arguments to update many Reports.
     * @example
     * // Update many Reports
     * const report = await prisma.report.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Reports and only return the `id`
     * const reportWithIdOnly = await prisma.report.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ReportUpdateManyAndReturnArgs>(args: SelectSubset<T, ReportUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Report.
     * @param {ReportUpsertArgs} args - Arguments to update or create a Report.
     * @example
     * // Update or create a Report
     * const report = await prisma.report.upsert({
     *   create: {
     *     // ... data to create a Report
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Report we want to update
     *   }
     * })
     */
    upsert<T extends ReportUpsertArgs>(args: SelectSubset<T, ReportUpsertArgs<ExtArgs>>): Prisma__ReportClient<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Reports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportCountArgs} args - Arguments to filter Reports to count.
     * @example
     * // Count the number of Reports
     * const count = await prisma.report.count({
     *   where: {
     *     // ... the filter for the Reports we want to count
     *   }
     * })
    **/
    count<T extends ReportCountArgs>(
      args?: Subset<T, ReportCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ReportCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Report.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ReportAggregateArgs>(args: Subset<T, ReportAggregateArgs>): Prisma.PrismaPromise<GetReportAggregateType<T>>

    /**
     * Group by Report.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ReportGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ReportGroupByArgs['orderBy'] }
        : { orderBy?: ReportGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ReportGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetReportGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Report model
   */
  readonly fields: ReportFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Report.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ReportClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    audit<T extends AuditDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AuditDefaultArgs<ExtArgs>>): Prisma__AuditClient<$Result.GetResult<Prisma.$AuditPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Report model
   */
  interface ReportFieldRefs {
    readonly id: FieldRef<"Report", 'String'>
    readonly auditId: FieldRef<"Report", 'String'>
    readonly shareToken: FieldRef<"Report", 'String'>
    readonly isPublic: FieldRef<"Report", 'Boolean'>
    readonly expiresAt: FieldRef<"Report", 'DateTime'>
    readonly summaryJson: FieldRef<"Report", 'Json'>
    readonly createdAt: FieldRef<"Report", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Report findUnique
   */
  export type ReportFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Report
     */
    omit?: ReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportInclude<ExtArgs> | null
    /**
     * Filter, which Report to fetch.
     */
    where: ReportWhereUniqueInput
  }

  /**
   * Report findUniqueOrThrow
   */
  export type ReportFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Report
     */
    omit?: ReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportInclude<ExtArgs> | null
    /**
     * Filter, which Report to fetch.
     */
    where: ReportWhereUniqueInput
  }

  /**
   * Report findFirst
   */
  export type ReportFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Report
     */
    omit?: ReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportInclude<ExtArgs> | null
    /**
     * Filter, which Report to fetch.
     */
    where?: ReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reports to fetch.
     */
    orderBy?: ReportOrderByWithRelationInput | ReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Reports.
     */
    cursor?: ReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Reports.
     */
    distinct?: ReportScalarFieldEnum | ReportScalarFieldEnum[]
  }

  /**
   * Report findFirstOrThrow
   */
  export type ReportFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Report
     */
    omit?: ReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportInclude<ExtArgs> | null
    /**
     * Filter, which Report to fetch.
     */
    where?: ReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reports to fetch.
     */
    orderBy?: ReportOrderByWithRelationInput | ReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Reports.
     */
    cursor?: ReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Reports.
     */
    distinct?: ReportScalarFieldEnum | ReportScalarFieldEnum[]
  }

  /**
   * Report findMany
   */
  export type ReportFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Report
     */
    omit?: ReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportInclude<ExtArgs> | null
    /**
     * Filter, which Reports to fetch.
     */
    where?: ReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reports to fetch.
     */
    orderBy?: ReportOrderByWithRelationInput | ReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Reports.
     */
    cursor?: ReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reports.
     */
    skip?: number
    distinct?: ReportScalarFieldEnum | ReportScalarFieldEnum[]
  }

  /**
   * Report create
   */
  export type ReportCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Report
     */
    omit?: ReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportInclude<ExtArgs> | null
    /**
     * The data needed to create a Report.
     */
    data: XOR<ReportCreateInput, ReportUncheckedCreateInput>
  }

  /**
   * Report createMany
   */
  export type ReportCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Reports.
     */
    data: ReportCreateManyInput | ReportCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Report createManyAndReturn
   */
  export type ReportCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Report
     */
    omit?: ReportOmit<ExtArgs> | null
    /**
     * The data used to create many Reports.
     */
    data: ReportCreateManyInput | ReportCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Report update
   */
  export type ReportUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Report
     */
    omit?: ReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportInclude<ExtArgs> | null
    /**
     * The data needed to update a Report.
     */
    data: XOR<ReportUpdateInput, ReportUncheckedUpdateInput>
    /**
     * Choose, which Report to update.
     */
    where: ReportWhereUniqueInput
  }

  /**
   * Report updateMany
   */
  export type ReportUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Reports.
     */
    data: XOR<ReportUpdateManyMutationInput, ReportUncheckedUpdateManyInput>
    /**
     * Filter which Reports to update
     */
    where?: ReportWhereInput
    /**
     * Limit how many Reports to update.
     */
    limit?: number
  }

  /**
   * Report updateManyAndReturn
   */
  export type ReportUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Report
     */
    omit?: ReportOmit<ExtArgs> | null
    /**
     * The data used to update Reports.
     */
    data: XOR<ReportUpdateManyMutationInput, ReportUncheckedUpdateManyInput>
    /**
     * Filter which Reports to update
     */
    where?: ReportWhereInput
    /**
     * Limit how many Reports to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Report upsert
   */
  export type ReportUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Report
     */
    omit?: ReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportInclude<ExtArgs> | null
    /**
     * The filter to search for the Report to update in case it exists.
     */
    where: ReportWhereUniqueInput
    /**
     * In case the Report found by the `where` argument doesn't exist, create a new Report with this data.
     */
    create: XOR<ReportCreateInput, ReportUncheckedCreateInput>
    /**
     * In case the Report was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ReportUpdateInput, ReportUncheckedUpdateInput>
  }

  /**
   * Report delete
   */
  export type ReportDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Report
     */
    omit?: ReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportInclude<ExtArgs> | null
    /**
     * Filter which Report to delete.
     */
    where: ReportWhereUniqueInput
  }

  /**
   * Report deleteMany
   */
  export type ReportDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Reports to delete
     */
    where?: ReportWhereInput
    /**
     * Limit how many Reports to delete.
     */
    limit?: number
  }

  /**
   * Report without action
   */
  export type ReportDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Report
     */
    omit?: ReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserScalarFieldEnum: {
    id: 'id',
    email: 'email',
    passwordHash: 'passwordHash',
    fullName: 'fullName',
    companyName: 'companyName',
    agencyLogoUrl: 'agencyLogoUrl',
    brandPrimaryColor: 'brandPrimaryColor',
    reportFooterText: 'reportFooterText',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const WebsiteScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    domain: 'domain',
    baseUrl: 'baseUrl',
    name: 'name',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type WebsiteScalarFieldEnum = (typeof WebsiteScalarFieldEnum)[keyof typeof WebsiteScalarFieldEnum]


  export const AuditScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    websiteId: 'websiteId',
    targetUrl: 'targetUrl',
    status: 'status',
    progress: 'progress',
    currentStage: 'currentStage',
    errorMessage: 'errorMessage',
    maxPages: 'maxPages',
    maxDepth: 'maxDepth',
    pagesDiscovered: 'pagesDiscovered',
    pagesCrawled: 'pagesCrawled',
    crawlDurationMs: 'crawlDurationMs',
    overallScore: 'overallScore',
    seoScore: 'seoScore',
    performanceScore: 'performanceScore',
    technicalSeoScore: 'technicalSeoScore',
    accessibilityScore: 'accessibilityScore',
    linkHealthScore: 'linkHealthScore',
    criticalIssuesCount: 'criticalIssuesCount',
    highIssuesCount: 'highIssuesCount',
    mediumIssuesCount: 'mediumIssuesCount',
    lowIssuesCount: 'lowIssuesCount',
    startedAt: 'startedAt',
    completedAt: 'completedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type AuditScalarFieldEnum = (typeof AuditScalarFieldEnum)[keyof typeof AuditScalarFieldEnum]


  export const CrawledPageScalarFieldEnum: {
    id: 'id',
    auditId: 'auditId',
    url: 'url',
    normalizedUrl: 'normalizedUrl',
    depth: 'depth',
    statusCode: 'statusCode',
    redirectChain: 'redirectChain',
    contentType: 'contentType',
    responseTimeMs: 'responseTimeMs',
    pageSizeBytes: 'pageSizeBytes',
    title: 'title',
    metaDescription: 'metaDescription',
    canonicalUrl: 'canonicalUrl',
    robotsMeta: 'robotsMeta',
    xRobotsTag: 'xRobotsTag',
    h1Tags: 'h1Tags',
    h2Count: 'h2Count',
    wordCount: 'wordCount',
    imagesTotal: 'imagesTotal',
    imagesMissingAlt: 'imagesMissingAlt',
    internalLinks: 'internalLinks',
    externalLinks: 'externalLinks',
    hasViewport: 'hasViewport',
    hasLangAttr: 'hasLangAttr',
    jsonLdValid: 'jsonLdValid',
    createdAt: 'createdAt'
  };

  export type CrawledPageScalarFieldEnum = (typeof CrawledPageScalarFieldEnum)[keyof typeof CrawledPageScalarFieldEnum]


  export const SEOIssueScalarFieldEnum: {
    id: 'id',
    auditId: 'auditId',
    crawledPageId: 'crawledPageId',
    category: 'category',
    code: 'code',
    title: 'title',
    description: 'description',
    affectedUrl: 'affectedUrl',
    severity: 'severity',
    explanation: 'explanation',
    recommendation: 'recommendation',
    isInconclusive: 'isInconclusive',
    createdAt: 'createdAt'
  };

  export type SEOIssueScalarFieldEnum = (typeof SEOIssueScalarFieldEnum)[keyof typeof SEOIssueScalarFieldEnum]


  export const BrokenLinkScalarFieldEnum: {
    id: 'id',
    auditId: 'auditId',
    sourceUrl: 'sourceUrl',
    destinationUrl: 'destinationUrl',
    anchorText: 'anchorText',
    statusCode: 'statusCode',
    errorReason: 'errorReason',
    linkType: 'linkType',
    redirectCount: 'redirectCount',
    severity: 'severity',
    recommendation: 'recommendation',
    createdAt: 'createdAt'
  };

  export type BrokenLinkScalarFieldEnum = (typeof BrokenLinkScalarFieldEnum)[keyof typeof BrokenLinkScalarFieldEnum]


  export const PerformanceResultScalarFieldEnum: {
    id: 'id',
    auditId: 'auditId',
    testedUrl: 'testedUrl',
    formFactor: 'formFactor',
    performanceScore: 'performanceScore',
    accessibilityScore: 'accessibilityScore',
    bestPracticesScore: 'bestPracticesScore',
    seoScore: 'seoScore',
    fcpMs: 'fcpMs',
    lcpMs: 'lcpMs',
    speedIndexMs: 'speedIndexMs',
    tbtMs: 'tbtMs',
    cls: 'cls',
    pageWeightBytes: 'pageWeightBytes',
    networkRequests: 'networkRequests',
    opportunities: 'opportunities',
    diagnostics: 'diagnostics',
    disclaimer: 'disclaimer',
    createdAt: 'createdAt'
  };

  export type PerformanceResultScalarFieldEnum = (typeof PerformanceResultScalarFieldEnum)[keyof typeof PerformanceResultScalarFieldEnum]


  export const TechnicalSEOResultScalarFieldEnum: {
    id: 'id',
    auditId: 'auditId',
    checkKey: 'checkKey',
    checkName: 'checkName',
    status: 'status',
    details: 'details',
    explanation: 'explanation',
    recommendation: 'recommendation',
    createdAt: 'createdAt'
  };

  export type TechnicalSEOResultScalarFieldEnum = (typeof TechnicalSEOResultScalarFieldEnum)[keyof typeof TechnicalSEOResultScalarFieldEnum]


  export const AccessibilityIssueScalarFieldEnum: {
    id: 'id',
    auditId: 'auditId',
    testedUrl: 'testedUrl',
    ruleId: 'ruleId',
    impact: 'impact',
    title: 'title',
    description: 'description',
    affectedElements: 'affectedElements',
    nodesCount: 'nodesCount',
    recommendation: 'recommendation',
    createdAt: 'createdAt'
  };

  export type AccessibilityIssueScalarFieldEnum = (typeof AccessibilityIssueScalarFieldEnum)[keyof typeof AccessibilityIssueScalarFieldEnum]


  export const AuditHistoryScalarFieldEnum: {
    id: 'id',
    websiteId: 'websiteId',
    auditId: 'auditId',
    overallScore: 'overallScore',
    seoScore: 'seoScore',
    performanceScore: 'performanceScore',
    technicalSeoScore: 'technicalSeoScore',
    accessibilityScore: 'accessibilityScore',
    linkHealthScore: 'linkHealthScore',
    pagesCrawled: 'pagesCrawled',
    totalIssues: 'totalIssues',
    recordedAt: 'recordedAt'
  };

  export type AuditHistoryScalarFieldEnum = (typeof AuditHistoryScalarFieldEnum)[keyof typeof AuditHistoryScalarFieldEnum]


  export const ReportScalarFieldEnum: {
    id: 'id',
    auditId: 'auditId',
    shareToken: 'shareToken',
    isPublic: 'isPublic',
    expiresAt: 'expiresAt',
    summaryJson: 'summaryJson',
    createdAt: 'createdAt'
  };

  export type ReportScalarFieldEnum = (typeof ReportScalarFieldEnum)[keyof typeof ReportScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


  export const JsonNullValueInput: {
    JsonNull: typeof JsonNull
  };

  export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'AuditStatus'
   */
  export type EnumAuditStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AuditStatus'>
    


  /**
   * Reference to a field of type 'AuditStatus[]'
   */
  export type ListEnumAuditStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AuditStatus[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'IssueSeverity'
   */
  export type EnumIssueSeverityFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'IssueSeverity'>
    


  /**
   * Reference to a field of type 'IssueSeverity[]'
   */
  export type ListEnumIssueSeverityFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'IssueSeverity[]'>
    


  /**
   * Reference to a field of type 'LinkType'
   */
  export type EnumLinkTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'LinkType'>
    


  /**
   * Reference to a field of type 'LinkType[]'
   */
  export type ListEnumLinkTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'LinkType[]'>
    


  /**
   * Reference to a field of type 'DeviceFormFactor'
   */
  export type EnumDeviceFormFactorFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DeviceFormFactor'>
    


  /**
   * Reference to a field of type 'DeviceFormFactor[]'
   */
  export type ListEnumDeviceFormFactorFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DeviceFormFactor[]'>
    


  /**
   * Reference to a field of type 'CheckStatus'
   */
  export type EnumCheckStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'CheckStatus'>
    


  /**
   * Reference to a field of type 'CheckStatus[]'
   */
  export type ListEnumCheckStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'CheckStatus[]'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    passwordHash?: StringFilter<"User"> | string
    fullName?: StringFilter<"User"> | string
    companyName?: StringNullableFilter<"User"> | string | null
    agencyLogoUrl?: StringNullableFilter<"User"> | string | null
    brandPrimaryColor?: StringFilter<"User"> | string
    reportFooterText?: StringNullableFilter<"User"> | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    websites?: WebsiteListRelationFilter
    audits?: AuditListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    fullName?: SortOrder
    companyName?: SortOrderInput | SortOrder
    agencyLogoUrl?: SortOrderInput | SortOrder
    brandPrimaryColor?: SortOrder
    reportFooterText?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    websites?: WebsiteOrderByRelationAggregateInput
    audits?: AuditOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    passwordHash?: StringFilter<"User"> | string
    fullName?: StringFilter<"User"> | string
    companyName?: StringNullableFilter<"User"> | string | null
    agencyLogoUrl?: StringNullableFilter<"User"> | string | null
    brandPrimaryColor?: StringFilter<"User"> | string
    reportFooterText?: StringNullableFilter<"User"> | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    websites?: WebsiteListRelationFilter
    audits?: AuditListRelationFilter
  }, "id" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    fullName?: SortOrder
    companyName?: SortOrderInput | SortOrder
    agencyLogoUrl?: SortOrderInput | SortOrder
    brandPrimaryColor?: SortOrder
    reportFooterText?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    email?: StringWithAggregatesFilter<"User"> | string
    passwordHash?: StringWithAggregatesFilter<"User"> | string
    fullName?: StringWithAggregatesFilter<"User"> | string
    companyName?: StringNullableWithAggregatesFilter<"User"> | string | null
    agencyLogoUrl?: StringNullableWithAggregatesFilter<"User"> | string | null
    brandPrimaryColor?: StringWithAggregatesFilter<"User"> | string
    reportFooterText?: StringNullableWithAggregatesFilter<"User"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type WebsiteWhereInput = {
    AND?: WebsiteWhereInput | WebsiteWhereInput[]
    OR?: WebsiteWhereInput[]
    NOT?: WebsiteWhereInput | WebsiteWhereInput[]
    id?: StringFilter<"Website"> | string
    userId?: StringFilter<"Website"> | string
    domain?: StringFilter<"Website"> | string
    baseUrl?: StringFilter<"Website"> | string
    name?: StringNullableFilter<"Website"> | string | null
    createdAt?: DateTimeFilter<"Website"> | Date | string
    updatedAt?: DateTimeFilter<"Website"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    audits?: AuditListRelationFilter
    auditHistories?: AuditHistoryListRelationFilter
  }

  export type WebsiteOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    domain?: SortOrder
    baseUrl?: SortOrder
    name?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    user?: UserOrderByWithRelationInput
    audits?: AuditOrderByRelationAggregateInput
    auditHistories?: AuditHistoryOrderByRelationAggregateInput
  }

  export type WebsiteWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    userId_domain?: WebsiteUserIdDomainCompoundUniqueInput
    AND?: WebsiteWhereInput | WebsiteWhereInput[]
    OR?: WebsiteWhereInput[]
    NOT?: WebsiteWhereInput | WebsiteWhereInput[]
    userId?: StringFilter<"Website"> | string
    domain?: StringFilter<"Website"> | string
    baseUrl?: StringFilter<"Website"> | string
    name?: StringNullableFilter<"Website"> | string | null
    createdAt?: DateTimeFilter<"Website"> | Date | string
    updatedAt?: DateTimeFilter<"Website"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    audits?: AuditListRelationFilter
    auditHistories?: AuditHistoryListRelationFilter
  }, "id" | "userId_domain">

  export type WebsiteOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    domain?: SortOrder
    baseUrl?: SortOrder
    name?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: WebsiteCountOrderByAggregateInput
    _max?: WebsiteMaxOrderByAggregateInput
    _min?: WebsiteMinOrderByAggregateInput
  }

  export type WebsiteScalarWhereWithAggregatesInput = {
    AND?: WebsiteScalarWhereWithAggregatesInput | WebsiteScalarWhereWithAggregatesInput[]
    OR?: WebsiteScalarWhereWithAggregatesInput[]
    NOT?: WebsiteScalarWhereWithAggregatesInput | WebsiteScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Website"> | string
    userId?: StringWithAggregatesFilter<"Website"> | string
    domain?: StringWithAggregatesFilter<"Website"> | string
    baseUrl?: StringWithAggregatesFilter<"Website"> | string
    name?: StringNullableWithAggregatesFilter<"Website"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Website"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Website"> | Date | string
  }

  export type AuditWhereInput = {
    AND?: AuditWhereInput | AuditWhereInput[]
    OR?: AuditWhereInput[]
    NOT?: AuditWhereInput | AuditWhereInput[]
    id?: StringFilter<"Audit"> | string
    userId?: StringFilter<"Audit"> | string
    websiteId?: StringFilter<"Audit"> | string
    targetUrl?: StringFilter<"Audit"> | string
    status?: EnumAuditStatusFilter<"Audit"> | $Enums.AuditStatus
    progress?: IntFilter<"Audit"> | number
    currentStage?: StringFilter<"Audit"> | string
    errorMessage?: StringNullableFilter<"Audit"> | string | null
    maxPages?: IntFilter<"Audit"> | number
    maxDepth?: IntFilter<"Audit"> | number
    pagesDiscovered?: IntFilter<"Audit"> | number
    pagesCrawled?: IntFilter<"Audit"> | number
    crawlDurationMs?: IntNullableFilter<"Audit"> | number | null
    overallScore?: FloatNullableFilter<"Audit"> | number | null
    seoScore?: FloatNullableFilter<"Audit"> | number | null
    performanceScore?: FloatNullableFilter<"Audit"> | number | null
    technicalSeoScore?: FloatNullableFilter<"Audit"> | number | null
    accessibilityScore?: FloatNullableFilter<"Audit"> | number | null
    linkHealthScore?: FloatNullableFilter<"Audit"> | number | null
    criticalIssuesCount?: IntFilter<"Audit"> | number
    highIssuesCount?: IntFilter<"Audit"> | number
    mediumIssuesCount?: IntFilter<"Audit"> | number
    lowIssuesCount?: IntFilter<"Audit"> | number
    startedAt?: DateTimeNullableFilter<"Audit"> | Date | string | null
    completedAt?: DateTimeNullableFilter<"Audit"> | Date | string | null
    createdAt?: DateTimeFilter<"Audit"> | Date | string
    updatedAt?: DateTimeFilter<"Audit"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    website?: XOR<WebsiteScalarRelationFilter, WebsiteWhereInput>
    crawledPages?: CrawledPageListRelationFilter
    seoIssues?: SEOIssueListRelationFilter
    brokenLinks?: BrokenLinkListRelationFilter
    performanceResults?: PerformanceResultListRelationFilter
    technicalSeoResults?: TechnicalSEOResultListRelationFilter
    accessibilityIssues?: AccessibilityIssueListRelationFilter
    auditHistory?: XOR<AuditHistoryNullableScalarRelationFilter, AuditHistoryWhereInput> | null
    report?: XOR<ReportNullableScalarRelationFilter, ReportWhereInput> | null
  }

  export type AuditOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    websiteId?: SortOrder
    targetUrl?: SortOrder
    status?: SortOrder
    progress?: SortOrder
    currentStage?: SortOrder
    errorMessage?: SortOrderInput | SortOrder
    maxPages?: SortOrder
    maxDepth?: SortOrder
    pagesDiscovered?: SortOrder
    pagesCrawled?: SortOrder
    crawlDurationMs?: SortOrderInput | SortOrder
    overallScore?: SortOrderInput | SortOrder
    seoScore?: SortOrderInput | SortOrder
    performanceScore?: SortOrderInput | SortOrder
    technicalSeoScore?: SortOrderInput | SortOrder
    accessibilityScore?: SortOrderInput | SortOrder
    linkHealthScore?: SortOrderInput | SortOrder
    criticalIssuesCount?: SortOrder
    highIssuesCount?: SortOrder
    mediumIssuesCount?: SortOrder
    lowIssuesCount?: SortOrder
    startedAt?: SortOrderInput | SortOrder
    completedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    user?: UserOrderByWithRelationInput
    website?: WebsiteOrderByWithRelationInput
    crawledPages?: CrawledPageOrderByRelationAggregateInput
    seoIssues?: SEOIssueOrderByRelationAggregateInput
    brokenLinks?: BrokenLinkOrderByRelationAggregateInput
    performanceResults?: PerformanceResultOrderByRelationAggregateInput
    technicalSeoResults?: TechnicalSEOResultOrderByRelationAggregateInput
    accessibilityIssues?: AccessibilityIssueOrderByRelationAggregateInput
    auditHistory?: AuditHistoryOrderByWithRelationInput
    report?: ReportOrderByWithRelationInput
  }

  export type AuditWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: AuditWhereInput | AuditWhereInput[]
    OR?: AuditWhereInput[]
    NOT?: AuditWhereInput | AuditWhereInput[]
    userId?: StringFilter<"Audit"> | string
    websiteId?: StringFilter<"Audit"> | string
    targetUrl?: StringFilter<"Audit"> | string
    status?: EnumAuditStatusFilter<"Audit"> | $Enums.AuditStatus
    progress?: IntFilter<"Audit"> | number
    currentStage?: StringFilter<"Audit"> | string
    errorMessage?: StringNullableFilter<"Audit"> | string | null
    maxPages?: IntFilter<"Audit"> | number
    maxDepth?: IntFilter<"Audit"> | number
    pagesDiscovered?: IntFilter<"Audit"> | number
    pagesCrawled?: IntFilter<"Audit"> | number
    crawlDurationMs?: IntNullableFilter<"Audit"> | number | null
    overallScore?: FloatNullableFilter<"Audit"> | number | null
    seoScore?: FloatNullableFilter<"Audit"> | number | null
    performanceScore?: FloatNullableFilter<"Audit"> | number | null
    technicalSeoScore?: FloatNullableFilter<"Audit"> | number | null
    accessibilityScore?: FloatNullableFilter<"Audit"> | number | null
    linkHealthScore?: FloatNullableFilter<"Audit"> | number | null
    criticalIssuesCount?: IntFilter<"Audit"> | number
    highIssuesCount?: IntFilter<"Audit"> | number
    mediumIssuesCount?: IntFilter<"Audit"> | number
    lowIssuesCount?: IntFilter<"Audit"> | number
    startedAt?: DateTimeNullableFilter<"Audit"> | Date | string | null
    completedAt?: DateTimeNullableFilter<"Audit"> | Date | string | null
    createdAt?: DateTimeFilter<"Audit"> | Date | string
    updatedAt?: DateTimeFilter<"Audit"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    website?: XOR<WebsiteScalarRelationFilter, WebsiteWhereInput>
    crawledPages?: CrawledPageListRelationFilter
    seoIssues?: SEOIssueListRelationFilter
    brokenLinks?: BrokenLinkListRelationFilter
    performanceResults?: PerformanceResultListRelationFilter
    technicalSeoResults?: TechnicalSEOResultListRelationFilter
    accessibilityIssues?: AccessibilityIssueListRelationFilter
    auditHistory?: XOR<AuditHistoryNullableScalarRelationFilter, AuditHistoryWhereInput> | null
    report?: XOR<ReportNullableScalarRelationFilter, ReportWhereInput> | null
  }, "id">

  export type AuditOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    websiteId?: SortOrder
    targetUrl?: SortOrder
    status?: SortOrder
    progress?: SortOrder
    currentStage?: SortOrder
    errorMessage?: SortOrderInput | SortOrder
    maxPages?: SortOrder
    maxDepth?: SortOrder
    pagesDiscovered?: SortOrder
    pagesCrawled?: SortOrder
    crawlDurationMs?: SortOrderInput | SortOrder
    overallScore?: SortOrderInput | SortOrder
    seoScore?: SortOrderInput | SortOrder
    performanceScore?: SortOrderInput | SortOrder
    technicalSeoScore?: SortOrderInput | SortOrder
    accessibilityScore?: SortOrderInput | SortOrder
    linkHealthScore?: SortOrderInput | SortOrder
    criticalIssuesCount?: SortOrder
    highIssuesCount?: SortOrder
    mediumIssuesCount?: SortOrder
    lowIssuesCount?: SortOrder
    startedAt?: SortOrderInput | SortOrder
    completedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: AuditCountOrderByAggregateInput
    _avg?: AuditAvgOrderByAggregateInput
    _max?: AuditMaxOrderByAggregateInput
    _min?: AuditMinOrderByAggregateInput
    _sum?: AuditSumOrderByAggregateInput
  }

  export type AuditScalarWhereWithAggregatesInput = {
    AND?: AuditScalarWhereWithAggregatesInput | AuditScalarWhereWithAggregatesInput[]
    OR?: AuditScalarWhereWithAggregatesInput[]
    NOT?: AuditScalarWhereWithAggregatesInput | AuditScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Audit"> | string
    userId?: StringWithAggregatesFilter<"Audit"> | string
    websiteId?: StringWithAggregatesFilter<"Audit"> | string
    targetUrl?: StringWithAggregatesFilter<"Audit"> | string
    status?: EnumAuditStatusWithAggregatesFilter<"Audit"> | $Enums.AuditStatus
    progress?: IntWithAggregatesFilter<"Audit"> | number
    currentStage?: StringWithAggregatesFilter<"Audit"> | string
    errorMessage?: StringNullableWithAggregatesFilter<"Audit"> | string | null
    maxPages?: IntWithAggregatesFilter<"Audit"> | number
    maxDepth?: IntWithAggregatesFilter<"Audit"> | number
    pagesDiscovered?: IntWithAggregatesFilter<"Audit"> | number
    pagesCrawled?: IntWithAggregatesFilter<"Audit"> | number
    crawlDurationMs?: IntNullableWithAggregatesFilter<"Audit"> | number | null
    overallScore?: FloatNullableWithAggregatesFilter<"Audit"> | number | null
    seoScore?: FloatNullableWithAggregatesFilter<"Audit"> | number | null
    performanceScore?: FloatNullableWithAggregatesFilter<"Audit"> | number | null
    technicalSeoScore?: FloatNullableWithAggregatesFilter<"Audit"> | number | null
    accessibilityScore?: FloatNullableWithAggregatesFilter<"Audit"> | number | null
    linkHealthScore?: FloatNullableWithAggregatesFilter<"Audit"> | number | null
    criticalIssuesCount?: IntWithAggregatesFilter<"Audit"> | number
    highIssuesCount?: IntWithAggregatesFilter<"Audit"> | number
    mediumIssuesCount?: IntWithAggregatesFilter<"Audit"> | number
    lowIssuesCount?: IntWithAggregatesFilter<"Audit"> | number
    startedAt?: DateTimeNullableWithAggregatesFilter<"Audit"> | Date | string | null
    completedAt?: DateTimeNullableWithAggregatesFilter<"Audit"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Audit"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Audit"> | Date | string
  }

  export type CrawledPageWhereInput = {
    AND?: CrawledPageWhereInput | CrawledPageWhereInput[]
    OR?: CrawledPageWhereInput[]
    NOT?: CrawledPageWhereInput | CrawledPageWhereInput[]
    id?: StringFilter<"CrawledPage"> | string
    auditId?: StringFilter<"CrawledPage"> | string
    url?: StringFilter<"CrawledPage"> | string
    normalizedUrl?: StringFilter<"CrawledPage"> | string
    depth?: IntFilter<"CrawledPage"> | number
    statusCode?: IntNullableFilter<"CrawledPage"> | number | null
    redirectChain?: JsonNullableFilter<"CrawledPage">
    contentType?: StringNullableFilter<"CrawledPage"> | string | null
    responseTimeMs?: IntNullableFilter<"CrawledPage"> | number | null
    pageSizeBytes?: IntNullableFilter<"CrawledPage"> | number | null
    title?: StringNullableFilter<"CrawledPage"> | string | null
    metaDescription?: StringNullableFilter<"CrawledPage"> | string | null
    canonicalUrl?: StringNullableFilter<"CrawledPage"> | string | null
    robotsMeta?: StringNullableFilter<"CrawledPage"> | string | null
    xRobotsTag?: StringNullableFilter<"CrawledPage"> | string | null
    h1Tags?: StringNullableListFilter<"CrawledPage">
    h2Count?: IntFilter<"CrawledPage"> | number
    wordCount?: IntFilter<"CrawledPage"> | number
    imagesTotal?: IntFilter<"CrawledPage"> | number
    imagesMissingAlt?: IntFilter<"CrawledPage"> | number
    internalLinks?: IntFilter<"CrawledPage"> | number
    externalLinks?: IntFilter<"CrawledPage"> | number
    hasViewport?: BoolFilter<"CrawledPage"> | boolean
    hasLangAttr?: BoolFilter<"CrawledPage"> | boolean
    jsonLdValid?: BoolNullableFilter<"CrawledPage"> | boolean | null
    createdAt?: DateTimeFilter<"CrawledPage"> | Date | string
    audit?: XOR<AuditScalarRelationFilter, AuditWhereInput>
    seoIssues?: SEOIssueListRelationFilter
  }

  export type CrawledPageOrderByWithRelationInput = {
    id?: SortOrder
    auditId?: SortOrder
    url?: SortOrder
    normalizedUrl?: SortOrder
    depth?: SortOrder
    statusCode?: SortOrderInput | SortOrder
    redirectChain?: SortOrderInput | SortOrder
    contentType?: SortOrderInput | SortOrder
    responseTimeMs?: SortOrderInput | SortOrder
    pageSizeBytes?: SortOrderInput | SortOrder
    title?: SortOrderInput | SortOrder
    metaDescription?: SortOrderInput | SortOrder
    canonicalUrl?: SortOrderInput | SortOrder
    robotsMeta?: SortOrderInput | SortOrder
    xRobotsTag?: SortOrderInput | SortOrder
    h1Tags?: SortOrder
    h2Count?: SortOrder
    wordCount?: SortOrder
    imagesTotal?: SortOrder
    imagesMissingAlt?: SortOrder
    internalLinks?: SortOrder
    externalLinks?: SortOrder
    hasViewport?: SortOrder
    hasLangAttr?: SortOrder
    jsonLdValid?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    audit?: AuditOrderByWithRelationInput
    seoIssues?: SEOIssueOrderByRelationAggregateInput
  }

  export type CrawledPageWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    auditId_normalizedUrl?: CrawledPageAuditIdNormalizedUrlCompoundUniqueInput
    AND?: CrawledPageWhereInput | CrawledPageWhereInput[]
    OR?: CrawledPageWhereInput[]
    NOT?: CrawledPageWhereInput | CrawledPageWhereInput[]
    auditId?: StringFilter<"CrawledPage"> | string
    url?: StringFilter<"CrawledPage"> | string
    normalizedUrl?: StringFilter<"CrawledPage"> | string
    depth?: IntFilter<"CrawledPage"> | number
    statusCode?: IntNullableFilter<"CrawledPage"> | number | null
    redirectChain?: JsonNullableFilter<"CrawledPage">
    contentType?: StringNullableFilter<"CrawledPage"> | string | null
    responseTimeMs?: IntNullableFilter<"CrawledPage"> | number | null
    pageSizeBytes?: IntNullableFilter<"CrawledPage"> | number | null
    title?: StringNullableFilter<"CrawledPage"> | string | null
    metaDescription?: StringNullableFilter<"CrawledPage"> | string | null
    canonicalUrl?: StringNullableFilter<"CrawledPage"> | string | null
    robotsMeta?: StringNullableFilter<"CrawledPage"> | string | null
    xRobotsTag?: StringNullableFilter<"CrawledPage"> | string | null
    h1Tags?: StringNullableListFilter<"CrawledPage">
    h2Count?: IntFilter<"CrawledPage"> | number
    wordCount?: IntFilter<"CrawledPage"> | number
    imagesTotal?: IntFilter<"CrawledPage"> | number
    imagesMissingAlt?: IntFilter<"CrawledPage"> | number
    internalLinks?: IntFilter<"CrawledPage"> | number
    externalLinks?: IntFilter<"CrawledPage"> | number
    hasViewport?: BoolFilter<"CrawledPage"> | boolean
    hasLangAttr?: BoolFilter<"CrawledPage"> | boolean
    jsonLdValid?: BoolNullableFilter<"CrawledPage"> | boolean | null
    createdAt?: DateTimeFilter<"CrawledPage"> | Date | string
    audit?: XOR<AuditScalarRelationFilter, AuditWhereInput>
    seoIssues?: SEOIssueListRelationFilter
  }, "id" | "auditId_normalizedUrl">

  export type CrawledPageOrderByWithAggregationInput = {
    id?: SortOrder
    auditId?: SortOrder
    url?: SortOrder
    normalizedUrl?: SortOrder
    depth?: SortOrder
    statusCode?: SortOrderInput | SortOrder
    redirectChain?: SortOrderInput | SortOrder
    contentType?: SortOrderInput | SortOrder
    responseTimeMs?: SortOrderInput | SortOrder
    pageSizeBytes?: SortOrderInput | SortOrder
    title?: SortOrderInput | SortOrder
    metaDescription?: SortOrderInput | SortOrder
    canonicalUrl?: SortOrderInput | SortOrder
    robotsMeta?: SortOrderInput | SortOrder
    xRobotsTag?: SortOrderInput | SortOrder
    h1Tags?: SortOrder
    h2Count?: SortOrder
    wordCount?: SortOrder
    imagesTotal?: SortOrder
    imagesMissingAlt?: SortOrder
    internalLinks?: SortOrder
    externalLinks?: SortOrder
    hasViewport?: SortOrder
    hasLangAttr?: SortOrder
    jsonLdValid?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: CrawledPageCountOrderByAggregateInput
    _avg?: CrawledPageAvgOrderByAggregateInput
    _max?: CrawledPageMaxOrderByAggregateInput
    _min?: CrawledPageMinOrderByAggregateInput
    _sum?: CrawledPageSumOrderByAggregateInput
  }

  export type CrawledPageScalarWhereWithAggregatesInput = {
    AND?: CrawledPageScalarWhereWithAggregatesInput | CrawledPageScalarWhereWithAggregatesInput[]
    OR?: CrawledPageScalarWhereWithAggregatesInput[]
    NOT?: CrawledPageScalarWhereWithAggregatesInput | CrawledPageScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"CrawledPage"> | string
    auditId?: StringWithAggregatesFilter<"CrawledPage"> | string
    url?: StringWithAggregatesFilter<"CrawledPage"> | string
    normalizedUrl?: StringWithAggregatesFilter<"CrawledPage"> | string
    depth?: IntWithAggregatesFilter<"CrawledPage"> | number
    statusCode?: IntNullableWithAggregatesFilter<"CrawledPage"> | number | null
    redirectChain?: JsonNullableWithAggregatesFilter<"CrawledPage">
    contentType?: StringNullableWithAggregatesFilter<"CrawledPage"> | string | null
    responseTimeMs?: IntNullableWithAggregatesFilter<"CrawledPage"> | number | null
    pageSizeBytes?: IntNullableWithAggregatesFilter<"CrawledPage"> | number | null
    title?: StringNullableWithAggregatesFilter<"CrawledPage"> | string | null
    metaDescription?: StringNullableWithAggregatesFilter<"CrawledPage"> | string | null
    canonicalUrl?: StringNullableWithAggregatesFilter<"CrawledPage"> | string | null
    robotsMeta?: StringNullableWithAggregatesFilter<"CrawledPage"> | string | null
    xRobotsTag?: StringNullableWithAggregatesFilter<"CrawledPage"> | string | null
    h1Tags?: StringNullableListFilter<"CrawledPage">
    h2Count?: IntWithAggregatesFilter<"CrawledPage"> | number
    wordCount?: IntWithAggregatesFilter<"CrawledPage"> | number
    imagesTotal?: IntWithAggregatesFilter<"CrawledPage"> | number
    imagesMissingAlt?: IntWithAggregatesFilter<"CrawledPage"> | number
    internalLinks?: IntWithAggregatesFilter<"CrawledPage"> | number
    externalLinks?: IntWithAggregatesFilter<"CrawledPage"> | number
    hasViewport?: BoolWithAggregatesFilter<"CrawledPage"> | boolean
    hasLangAttr?: BoolWithAggregatesFilter<"CrawledPage"> | boolean
    jsonLdValid?: BoolNullableWithAggregatesFilter<"CrawledPage"> | boolean | null
    createdAt?: DateTimeWithAggregatesFilter<"CrawledPage"> | Date | string
  }

  export type SEOIssueWhereInput = {
    AND?: SEOIssueWhereInput | SEOIssueWhereInput[]
    OR?: SEOIssueWhereInput[]
    NOT?: SEOIssueWhereInput | SEOIssueWhereInput[]
    id?: StringFilter<"SEOIssue"> | string
    auditId?: StringFilter<"SEOIssue"> | string
    crawledPageId?: StringNullableFilter<"SEOIssue"> | string | null
    category?: StringFilter<"SEOIssue"> | string
    code?: StringFilter<"SEOIssue"> | string
    title?: StringFilter<"SEOIssue"> | string
    description?: StringFilter<"SEOIssue"> | string
    affectedUrl?: StringFilter<"SEOIssue"> | string
    severity?: EnumIssueSeverityFilter<"SEOIssue"> | $Enums.IssueSeverity
    explanation?: StringFilter<"SEOIssue"> | string
    recommendation?: StringFilter<"SEOIssue"> | string
    isInconclusive?: BoolFilter<"SEOIssue"> | boolean
    createdAt?: DateTimeFilter<"SEOIssue"> | Date | string
    audit?: XOR<AuditScalarRelationFilter, AuditWhereInput>
    crawledPage?: XOR<CrawledPageNullableScalarRelationFilter, CrawledPageWhereInput> | null
  }

  export type SEOIssueOrderByWithRelationInput = {
    id?: SortOrder
    auditId?: SortOrder
    crawledPageId?: SortOrderInput | SortOrder
    category?: SortOrder
    code?: SortOrder
    title?: SortOrder
    description?: SortOrder
    affectedUrl?: SortOrder
    severity?: SortOrder
    explanation?: SortOrder
    recommendation?: SortOrder
    isInconclusive?: SortOrder
    createdAt?: SortOrder
    audit?: AuditOrderByWithRelationInput
    crawledPage?: CrawledPageOrderByWithRelationInput
  }

  export type SEOIssueWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: SEOIssueWhereInput | SEOIssueWhereInput[]
    OR?: SEOIssueWhereInput[]
    NOT?: SEOIssueWhereInput | SEOIssueWhereInput[]
    auditId?: StringFilter<"SEOIssue"> | string
    crawledPageId?: StringNullableFilter<"SEOIssue"> | string | null
    category?: StringFilter<"SEOIssue"> | string
    code?: StringFilter<"SEOIssue"> | string
    title?: StringFilter<"SEOIssue"> | string
    description?: StringFilter<"SEOIssue"> | string
    affectedUrl?: StringFilter<"SEOIssue"> | string
    severity?: EnumIssueSeverityFilter<"SEOIssue"> | $Enums.IssueSeverity
    explanation?: StringFilter<"SEOIssue"> | string
    recommendation?: StringFilter<"SEOIssue"> | string
    isInconclusive?: BoolFilter<"SEOIssue"> | boolean
    createdAt?: DateTimeFilter<"SEOIssue"> | Date | string
    audit?: XOR<AuditScalarRelationFilter, AuditWhereInput>
    crawledPage?: XOR<CrawledPageNullableScalarRelationFilter, CrawledPageWhereInput> | null
  }, "id">

  export type SEOIssueOrderByWithAggregationInput = {
    id?: SortOrder
    auditId?: SortOrder
    crawledPageId?: SortOrderInput | SortOrder
    category?: SortOrder
    code?: SortOrder
    title?: SortOrder
    description?: SortOrder
    affectedUrl?: SortOrder
    severity?: SortOrder
    explanation?: SortOrder
    recommendation?: SortOrder
    isInconclusive?: SortOrder
    createdAt?: SortOrder
    _count?: SEOIssueCountOrderByAggregateInput
    _max?: SEOIssueMaxOrderByAggregateInput
    _min?: SEOIssueMinOrderByAggregateInput
  }

  export type SEOIssueScalarWhereWithAggregatesInput = {
    AND?: SEOIssueScalarWhereWithAggregatesInput | SEOIssueScalarWhereWithAggregatesInput[]
    OR?: SEOIssueScalarWhereWithAggregatesInput[]
    NOT?: SEOIssueScalarWhereWithAggregatesInput | SEOIssueScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"SEOIssue"> | string
    auditId?: StringWithAggregatesFilter<"SEOIssue"> | string
    crawledPageId?: StringNullableWithAggregatesFilter<"SEOIssue"> | string | null
    category?: StringWithAggregatesFilter<"SEOIssue"> | string
    code?: StringWithAggregatesFilter<"SEOIssue"> | string
    title?: StringWithAggregatesFilter<"SEOIssue"> | string
    description?: StringWithAggregatesFilter<"SEOIssue"> | string
    affectedUrl?: StringWithAggregatesFilter<"SEOIssue"> | string
    severity?: EnumIssueSeverityWithAggregatesFilter<"SEOIssue"> | $Enums.IssueSeverity
    explanation?: StringWithAggregatesFilter<"SEOIssue"> | string
    recommendation?: StringWithAggregatesFilter<"SEOIssue"> | string
    isInconclusive?: BoolWithAggregatesFilter<"SEOIssue"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"SEOIssue"> | Date | string
  }

  export type BrokenLinkWhereInput = {
    AND?: BrokenLinkWhereInput | BrokenLinkWhereInput[]
    OR?: BrokenLinkWhereInput[]
    NOT?: BrokenLinkWhereInput | BrokenLinkWhereInput[]
    id?: StringFilter<"BrokenLink"> | string
    auditId?: StringFilter<"BrokenLink"> | string
    sourceUrl?: StringFilter<"BrokenLink"> | string
    destinationUrl?: StringFilter<"BrokenLink"> | string
    anchorText?: StringNullableFilter<"BrokenLink"> | string | null
    statusCode?: IntNullableFilter<"BrokenLink"> | number | null
    errorReason?: StringNullableFilter<"BrokenLink"> | string | null
    linkType?: EnumLinkTypeFilter<"BrokenLink"> | $Enums.LinkType
    redirectCount?: IntFilter<"BrokenLink"> | number
    severity?: EnumIssueSeverityFilter<"BrokenLink"> | $Enums.IssueSeverity
    recommendation?: StringFilter<"BrokenLink"> | string
    createdAt?: DateTimeFilter<"BrokenLink"> | Date | string
    audit?: XOR<AuditScalarRelationFilter, AuditWhereInput>
  }

  export type BrokenLinkOrderByWithRelationInput = {
    id?: SortOrder
    auditId?: SortOrder
    sourceUrl?: SortOrder
    destinationUrl?: SortOrder
    anchorText?: SortOrderInput | SortOrder
    statusCode?: SortOrderInput | SortOrder
    errorReason?: SortOrderInput | SortOrder
    linkType?: SortOrder
    redirectCount?: SortOrder
    severity?: SortOrder
    recommendation?: SortOrder
    createdAt?: SortOrder
    audit?: AuditOrderByWithRelationInput
  }

  export type BrokenLinkWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: BrokenLinkWhereInput | BrokenLinkWhereInput[]
    OR?: BrokenLinkWhereInput[]
    NOT?: BrokenLinkWhereInput | BrokenLinkWhereInput[]
    auditId?: StringFilter<"BrokenLink"> | string
    sourceUrl?: StringFilter<"BrokenLink"> | string
    destinationUrl?: StringFilter<"BrokenLink"> | string
    anchorText?: StringNullableFilter<"BrokenLink"> | string | null
    statusCode?: IntNullableFilter<"BrokenLink"> | number | null
    errorReason?: StringNullableFilter<"BrokenLink"> | string | null
    linkType?: EnumLinkTypeFilter<"BrokenLink"> | $Enums.LinkType
    redirectCount?: IntFilter<"BrokenLink"> | number
    severity?: EnumIssueSeverityFilter<"BrokenLink"> | $Enums.IssueSeverity
    recommendation?: StringFilter<"BrokenLink"> | string
    createdAt?: DateTimeFilter<"BrokenLink"> | Date | string
    audit?: XOR<AuditScalarRelationFilter, AuditWhereInput>
  }, "id">

  export type BrokenLinkOrderByWithAggregationInput = {
    id?: SortOrder
    auditId?: SortOrder
    sourceUrl?: SortOrder
    destinationUrl?: SortOrder
    anchorText?: SortOrderInput | SortOrder
    statusCode?: SortOrderInput | SortOrder
    errorReason?: SortOrderInput | SortOrder
    linkType?: SortOrder
    redirectCount?: SortOrder
    severity?: SortOrder
    recommendation?: SortOrder
    createdAt?: SortOrder
    _count?: BrokenLinkCountOrderByAggregateInput
    _avg?: BrokenLinkAvgOrderByAggregateInput
    _max?: BrokenLinkMaxOrderByAggregateInput
    _min?: BrokenLinkMinOrderByAggregateInput
    _sum?: BrokenLinkSumOrderByAggregateInput
  }

  export type BrokenLinkScalarWhereWithAggregatesInput = {
    AND?: BrokenLinkScalarWhereWithAggregatesInput | BrokenLinkScalarWhereWithAggregatesInput[]
    OR?: BrokenLinkScalarWhereWithAggregatesInput[]
    NOT?: BrokenLinkScalarWhereWithAggregatesInput | BrokenLinkScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"BrokenLink"> | string
    auditId?: StringWithAggregatesFilter<"BrokenLink"> | string
    sourceUrl?: StringWithAggregatesFilter<"BrokenLink"> | string
    destinationUrl?: StringWithAggregatesFilter<"BrokenLink"> | string
    anchorText?: StringNullableWithAggregatesFilter<"BrokenLink"> | string | null
    statusCode?: IntNullableWithAggregatesFilter<"BrokenLink"> | number | null
    errorReason?: StringNullableWithAggregatesFilter<"BrokenLink"> | string | null
    linkType?: EnumLinkTypeWithAggregatesFilter<"BrokenLink"> | $Enums.LinkType
    redirectCount?: IntWithAggregatesFilter<"BrokenLink"> | number
    severity?: EnumIssueSeverityWithAggregatesFilter<"BrokenLink"> | $Enums.IssueSeverity
    recommendation?: StringWithAggregatesFilter<"BrokenLink"> | string
    createdAt?: DateTimeWithAggregatesFilter<"BrokenLink"> | Date | string
  }

  export type PerformanceResultWhereInput = {
    AND?: PerformanceResultWhereInput | PerformanceResultWhereInput[]
    OR?: PerformanceResultWhereInput[]
    NOT?: PerformanceResultWhereInput | PerformanceResultWhereInput[]
    id?: StringFilter<"PerformanceResult"> | string
    auditId?: StringFilter<"PerformanceResult"> | string
    testedUrl?: StringFilter<"PerformanceResult"> | string
    formFactor?: EnumDeviceFormFactorFilter<"PerformanceResult"> | $Enums.DeviceFormFactor
    performanceScore?: FloatNullableFilter<"PerformanceResult"> | number | null
    accessibilityScore?: FloatNullableFilter<"PerformanceResult"> | number | null
    bestPracticesScore?: FloatNullableFilter<"PerformanceResult"> | number | null
    seoScore?: FloatNullableFilter<"PerformanceResult"> | number | null
    fcpMs?: FloatNullableFilter<"PerformanceResult"> | number | null
    lcpMs?: FloatNullableFilter<"PerformanceResult"> | number | null
    speedIndexMs?: FloatNullableFilter<"PerformanceResult"> | number | null
    tbtMs?: FloatNullableFilter<"PerformanceResult"> | number | null
    cls?: FloatNullableFilter<"PerformanceResult"> | number | null
    pageWeightBytes?: IntNullableFilter<"PerformanceResult"> | number | null
    networkRequests?: IntNullableFilter<"PerformanceResult"> | number | null
    opportunities?: JsonNullableFilter<"PerformanceResult">
    diagnostics?: JsonNullableFilter<"PerformanceResult">
    disclaimer?: StringFilter<"PerformanceResult"> | string
    createdAt?: DateTimeFilter<"PerformanceResult"> | Date | string
    audit?: XOR<AuditScalarRelationFilter, AuditWhereInput>
  }

  export type PerformanceResultOrderByWithRelationInput = {
    id?: SortOrder
    auditId?: SortOrder
    testedUrl?: SortOrder
    formFactor?: SortOrder
    performanceScore?: SortOrderInput | SortOrder
    accessibilityScore?: SortOrderInput | SortOrder
    bestPracticesScore?: SortOrderInput | SortOrder
    seoScore?: SortOrderInput | SortOrder
    fcpMs?: SortOrderInput | SortOrder
    lcpMs?: SortOrderInput | SortOrder
    speedIndexMs?: SortOrderInput | SortOrder
    tbtMs?: SortOrderInput | SortOrder
    cls?: SortOrderInput | SortOrder
    pageWeightBytes?: SortOrderInput | SortOrder
    networkRequests?: SortOrderInput | SortOrder
    opportunities?: SortOrderInput | SortOrder
    diagnostics?: SortOrderInput | SortOrder
    disclaimer?: SortOrder
    createdAt?: SortOrder
    audit?: AuditOrderByWithRelationInput
  }

  export type PerformanceResultWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: PerformanceResultWhereInput | PerformanceResultWhereInput[]
    OR?: PerformanceResultWhereInput[]
    NOT?: PerformanceResultWhereInput | PerformanceResultWhereInput[]
    auditId?: StringFilter<"PerformanceResult"> | string
    testedUrl?: StringFilter<"PerformanceResult"> | string
    formFactor?: EnumDeviceFormFactorFilter<"PerformanceResult"> | $Enums.DeviceFormFactor
    performanceScore?: FloatNullableFilter<"PerformanceResult"> | number | null
    accessibilityScore?: FloatNullableFilter<"PerformanceResult"> | number | null
    bestPracticesScore?: FloatNullableFilter<"PerformanceResult"> | number | null
    seoScore?: FloatNullableFilter<"PerformanceResult"> | number | null
    fcpMs?: FloatNullableFilter<"PerformanceResult"> | number | null
    lcpMs?: FloatNullableFilter<"PerformanceResult"> | number | null
    speedIndexMs?: FloatNullableFilter<"PerformanceResult"> | number | null
    tbtMs?: FloatNullableFilter<"PerformanceResult"> | number | null
    cls?: FloatNullableFilter<"PerformanceResult"> | number | null
    pageWeightBytes?: IntNullableFilter<"PerformanceResult"> | number | null
    networkRequests?: IntNullableFilter<"PerformanceResult"> | number | null
    opportunities?: JsonNullableFilter<"PerformanceResult">
    diagnostics?: JsonNullableFilter<"PerformanceResult">
    disclaimer?: StringFilter<"PerformanceResult"> | string
    createdAt?: DateTimeFilter<"PerformanceResult"> | Date | string
    audit?: XOR<AuditScalarRelationFilter, AuditWhereInput>
  }, "id">

  export type PerformanceResultOrderByWithAggregationInput = {
    id?: SortOrder
    auditId?: SortOrder
    testedUrl?: SortOrder
    formFactor?: SortOrder
    performanceScore?: SortOrderInput | SortOrder
    accessibilityScore?: SortOrderInput | SortOrder
    bestPracticesScore?: SortOrderInput | SortOrder
    seoScore?: SortOrderInput | SortOrder
    fcpMs?: SortOrderInput | SortOrder
    lcpMs?: SortOrderInput | SortOrder
    speedIndexMs?: SortOrderInput | SortOrder
    tbtMs?: SortOrderInput | SortOrder
    cls?: SortOrderInput | SortOrder
    pageWeightBytes?: SortOrderInput | SortOrder
    networkRequests?: SortOrderInput | SortOrder
    opportunities?: SortOrderInput | SortOrder
    diagnostics?: SortOrderInput | SortOrder
    disclaimer?: SortOrder
    createdAt?: SortOrder
    _count?: PerformanceResultCountOrderByAggregateInput
    _avg?: PerformanceResultAvgOrderByAggregateInput
    _max?: PerformanceResultMaxOrderByAggregateInput
    _min?: PerformanceResultMinOrderByAggregateInput
    _sum?: PerformanceResultSumOrderByAggregateInput
  }

  export type PerformanceResultScalarWhereWithAggregatesInput = {
    AND?: PerformanceResultScalarWhereWithAggregatesInput | PerformanceResultScalarWhereWithAggregatesInput[]
    OR?: PerformanceResultScalarWhereWithAggregatesInput[]
    NOT?: PerformanceResultScalarWhereWithAggregatesInput | PerformanceResultScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"PerformanceResult"> | string
    auditId?: StringWithAggregatesFilter<"PerformanceResult"> | string
    testedUrl?: StringWithAggregatesFilter<"PerformanceResult"> | string
    formFactor?: EnumDeviceFormFactorWithAggregatesFilter<"PerformanceResult"> | $Enums.DeviceFormFactor
    performanceScore?: FloatNullableWithAggregatesFilter<"PerformanceResult"> | number | null
    accessibilityScore?: FloatNullableWithAggregatesFilter<"PerformanceResult"> | number | null
    bestPracticesScore?: FloatNullableWithAggregatesFilter<"PerformanceResult"> | number | null
    seoScore?: FloatNullableWithAggregatesFilter<"PerformanceResult"> | number | null
    fcpMs?: FloatNullableWithAggregatesFilter<"PerformanceResult"> | number | null
    lcpMs?: FloatNullableWithAggregatesFilter<"PerformanceResult"> | number | null
    speedIndexMs?: FloatNullableWithAggregatesFilter<"PerformanceResult"> | number | null
    tbtMs?: FloatNullableWithAggregatesFilter<"PerformanceResult"> | number | null
    cls?: FloatNullableWithAggregatesFilter<"PerformanceResult"> | number | null
    pageWeightBytes?: IntNullableWithAggregatesFilter<"PerformanceResult"> | number | null
    networkRequests?: IntNullableWithAggregatesFilter<"PerformanceResult"> | number | null
    opportunities?: JsonNullableWithAggregatesFilter<"PerformanceResult">
    diagnostics?: JsonNullableWithAggregatesFilter<"PerformanceResult">
    disclaimer?: StringWithAggregatesFilter<"PerformanceResult"> | string
    createdAt?: DateTimeWithAggregatesFilter<"PerformanceResult"> | Date | string
  }

  export type TechnicalSEOResultWhereInput = {
    AND?: TechnicalSEOResultWhereInput | TechnicalSEOResultWhereInput[]
    OR?: TechnicalSEOResultWhereInput[]
    NOT?: TechnicalSEOResultWhereInput | TechnicalSEOResultWhereInput[]
    id?: StringFilter<"TechnicalSEOResult"> | string
    auditId?: StringFilter<"TechnicalSEOResult"> | string
    checkKey?: StringFilter<"TechnicalSEOResult"> | string
    checkName?: StringFilter<"TechnicalSEOResult"> | string
    status?: EnumCheckStatusFilter<"TechnicalSEOResult"> | $Enums.CheckStatus
    details?: StringFilter<"TechnicalSEOResult"> | string
    explanation?: StringFilter<"TechnicalSEOResult"> | string
    recommendation?: StringFilter<"TechnicalSEOResult"> | string
    createdAt?: DateTimeFilter<"TechnicalSEOResult"> | Date | string
    audit?: XOR<AuditScalarRelationFilter, AuditWhereInput>
  }

  export type TechnicalSEOResultOrderByWithRelationInput = {
    id?: SortOrder
    auditId?: SortOrder
    checkKey?: SortOrder
    checkName?: SortOrder
    status?: SortOrder
    details?: SortOrder
    explanation?: SortOrder
    recommendation?: SortOrder
    createdAt?: SortOrder
    audit?: AuditOrderByWithRelationInput
  }

  export type TechnicalSEOResultWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: TechnicalSEOResultWhereInput | TechnicalSEOResultWhereInput[]
    OR?: TechnicalSEOResultWhereInput[]
    NOT?: TechnicalSEOResultWhereInput | TechnicalSEOResultWhereInput[]
    auditId?: StringFilter<"TechnicalSEOResult"> | string
    checkKey?: StringFilter<"TechnicalSEOResult"> | string
    checkName?: StringFilter<"TechnicalSEOResult"> | string
    status?: EnumCheckStatusFilter<"TechnicalSEOResult"> | $Enums.CheckStatus
    details?: StringFilter<"TechnicalSEOResult"> | string
    explanation?: StringFilter<"TechnicalSEOResult"> | string
    recommendation?: StringFilter<"TechnicalSEOResult"> | string
    createdAt?: DateTimeFilter<"TechnicalSEOResult"> | Date | string
    audit?: XOR<AuditScalarRelationFilter, AuditWhereInput>
  }, "id">

  export type TechnicalSEOResultOrderByWithAggregationInput = {
    id?: SortOrder
    auditId?: SortOrder
    checkKey?: SortOrder
    checkName?: SortOrder
    status?: SortOrder
    details?: SortOrder
    explanation?: SortOrder
    recommendation?: SortOrder
    createdAt?: SortOrder
    _count?: TechnicalSEOResultCountOrderByAggregateInput
    _max?: TechnicalSEOResultMaxOrderByAggregateInput
    _min?: TechnicalSEOResultMinOrderByAggregateInput
  }

  export type TechnicalSEOResultScalarWhereWithAggregatesInput = {
    AND?: TechnicalSEOResultScalarWhereWithAggregatesInput | TechnicalSEOResultScalarWhereWithAggregatesInput[]
    OR?: TechnicalSEOResultScalarWhereWithAggregatesInput[]
    NOT?: TechnicalSEOResultScalarWhereWithAggregatesInput | TechnicalSEOResultScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"TechnicalSEOResult"> | string
    auditId?: StringWithAggregatesFilter<"TechnicalSEOResult"> | string
    checkKey?: StringWithAggregatesFilter<"TechnicalSEOResult"> | string
    checkName?: StringWithAggregatesFilter<"TechnicalSEOResult"> | string
    status?: EnumCheckStatusWithAggregatesFilter<"TechnicalSEOResult"> | $Enums.CheckStatus
    details?: StringWithAggregatesFilter<"TechnicalSEOResult"> | string
    explanation?: StringWithAggregatesFilter<"TechnicalSEOResult"> | string
    recommendation?: StringWithAggregatesFilter<"TechnicalSEOResult"> | string
    createdAt?: DateTimeWithAggregatesFilter<"TechnicalSEOResult"> | Date | string
  }

  export type AccessibilityIssueWhereInput = {
    AND?: AccessibilityIssueWhereInput | AccessibilityIssueWhereInput[]
    OR?: AccessibilityIssueWhereInput[]
    NOT?: AccessibilityIssueWhereInput | AccessibilityIssueWhereInput[]
    id?: StringFilter<"AccessibilityIssue"> | string
    auditId?: StringFilter<"AccessibilityIssue"> | string
    testedUrl?: StringFilter<"AccessibilityIssue"> | string
    ruleId?: StringFilter<"AccessibilityIssue"> | string
    impact?: EnumIssueSeverityFilter<"AccessibilityIssue"> | $Enums.IssueSeverity
    title?: StringFilter<"AccessibilityIssue"> | string
    description?: StringFilter<"AccessibilityIssue"> | string
    affectedElements?: JsonFilter<"AccessibilityIssue">
    nodesCount?: IntFilter<"AccessibilityIssue"> | number
    recommendation?: StringFilter<"AccessibilityIssue"> | string
    createdAt?: DateTimeFilter<"AccessibilityIssue"> | Date | string
    audit?: XOR<AuditScalarRelationFilter, AuditWhereInput>
  }

  export type AccessibilityIssueOrderByWithRelationInput = {
    id?: SortOrder
    auditId?: SortOrder
    testedUrl?: SortOrder
    ruleId?: SortOrder
    impact?: SortOrder
    title?: SortOrder
    description?: SortOrder
    affectedElements?: SortOrder
    nodesCount?: SortOrder
    recommendation?: SortOrder
    createdAt?: SortOrder
    audit?: AuditOrderByWithRelationInput
  }

  export type AccessibilityIssueWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: AccessibilityIssueWhereInput | AccessibilityIssueWhereInput[]
    OR?: AccessibilityIssueWhereInput[]
    NOT?: AccessibilityIssueWhereInput | AccessibilityIssueWhereInput[]
    auditId?: StringFilter<"AccessibilityIssue"> | string
    testedUrl?: StringFilter<"AccessibilityIssue"> | string
    ruleId?: StringFilter<"AccessibilityIssue"> | string
    impact?: EnumIssueSeverityFilter<"AccessibilityIssue"> | $Enums.IssueSeverity
    title?: StringFilter<"AccessibilityIssue"> | string
    description?: StringFilter<"AccessibilityIssue"> | string
    affectedElements?: JsonFilter<"AccessibilityIssue">
    nodesCount?: IntFilter<"AccessibilityIssue"> | number
    recommendation?: StringFilter<"AccessibilityIssue"> | string
    createdAt?: DateTimeFilter<"AccessibilityIssue"> | Date | string
    audit?: XOR<AuditScalarRelationFilter, AuditWhereInput>
  }, "id">

  export type AccessibilityIssueOrderByWithAggregationInput = {
    id?: SortOrder
    auditId?: SortOrder
    testedUrl?: SortOrder
    ruleId?: SortOrder
    impact?: SortOrder
    title?: SortOrder
    description?: SortOrder
    affectedElements?: SortOrder
    nodesCount?: SortOrder
    recommendation?: SortOrder
    createdAt?: SortOrder
    _count?: AccessibilityIssueCountOrderByAggregateInput
    _avg?: AccessibilityIssueAvgOrderByAggregateInput
    _max?: AccessibilityIssueMaxOrderByAggregateInput
    _min?: AccessibilityIssueMinOrderByAggregateInput
    _sum?: AccessibilityIssueSumOrderByAggregateInput
  }

  export type AccessibilityIssueScalarWhereWithAggregatesInput = {
    AND?: AccessibilityIssueScalarWhereWithAggregatesInput | AccessibilityIssueScalarWhereWithAggregatesInput[]
    OR?: AccessibilityIssueScalarWhereWithAggregatesInput[]
    NOT?: AccessibilityIssueScalarWhereWithAggregatesInput | AccessibilityIssueScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"AccessibilityIssue"> | string
    auditId?: StringWithAggregatesFilter<"AccessibilityIssue"> | string
    testedUrl?: StringWithAggregatesFilter<"AccessibilityIssue"> | string
    ruleId?: StringWithAggregatesFilter<"AccessibilityIssue"> | string
    impact?: EnumIssueSeverityWithAggregatesFilter<"AccessibilityIssue"> | $Enums.IssueSeverity
    title?: StringWithAggregatesFilter<"AccessibilityIssue"> | string
    description?: StringWithAggregatesFilter<"AccessibilityIssue"> | string
    affectedElements?: JsonWithAggregatesFilter<"AccessibilityIssue">
    nodesCount?: IntWithAggregatesFilter<"AccessibilityIssue"> | number
    recommendation?: StringWithAggregatesFilter<"AccessibilityIssue"> | string
    createdAt?: DateTimeWithAggregatesFilter<"AccessibilityIssue"> | Date | string
  }

  export type AuditHistoryWhereInput = {
    AND?: AuditHistoryWhereInput | AuditHistoryWhereInput[]
    OR?: AuditHistoryWhereInput[]
    NOT?: AuditHistoryWhereInput | AuditHistoryWhereInput[]
    id?: StringFilter<"AuditHistory"> | string
    websiteId?: StringFilter<"AuditHistory"> | string
    auditId?: StringFilter<"AuditHistory"> | string
    overallScore?: FloatFilter<"AuditHistory"> | number
    seoScore?: FloatFilter<"AuditHistory"> | number
    performanceScore?: FloatFilter<"AuditHistory"> | number
    technicalSeoScore?: FloatFilter<"AuditHistory"> | number
    accessibilityScore?: FloatFilter<"AuditHistory"> | number
    linkHealthScore?: FloatFilter<"AuditHistory"> | number
    pagesCrawled?: IntFilter<"AuditHistory"> | number
    totalIssues?: IntFilter<"AuditHistory"> | number
    recordedAt?: DateTimeFilter<"AuditHistory"> | Date | string
    website?: XOR<WebsiteScalarRelationFilter, WebsiteWhereInput>
    audit?: XOR<AuditScalarRelationFilter, AuditWhereInput>
  }

  export type AuditHistoryOrderByWithRelationInput = {
    id?: SortOrder
    websiteId?: SortOrder
    auditId?: SortOrder
    overallScore?: SortOrder
    seoScore?: SortOrder
    performanceScore?: SortOrder
    technicalSeoScore?: SortOrder
    accessibilityScore?: SortOrder
    linkHealthScore?: SortOrder
    pagesCrawled?: SortOrder
    totalIssues?: SortOrder
    recordedAt?: SortOrder
    website?: WebsiteOrderByWithRelationInput
    audit?: AuditOrderByWithRelationInput
  }

  export type AuditHistoryWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    auditId?: string
    AND?: AuditHistoryWhereInput | AuditHistoryWhereInput[]
    OR?: AuditHistoryWhereInput[]
    NOT?: AuditHistoryWhereInput | AuditHistoryWhereInput[]
    websiteId?: StringFilter<"AuditHistory"> | string
    overallScore?: FloatFilter<"AuditHistory"> | number
    seoScore?: FloatFilter<"AuditHistory"> | number
    performanceScore?: FloatFilter<"AuditHistory"> | number
    technicalSeoScore?: FloatFilter<"AuditHistory"> | number
    accessibilityScore?: FloatFilter<"AuditHistory"> | number
    linkHealthScore?: FloatFilter<"AuditHistory"> | number
    pagesCrawled?: IntFilter<"AuditHistory"> | number
    totalIssues?: IntFilter<"AuditHistory"> | number
    recordedAt?: DateTimeFilter<"AuditHistory"> | Date | string
    website?: XOR<WebsiteScalarRelationFilter, WebsiteWhereInput>
    audit?: XOR<AuditScalarRelationFilter, AuditWhereInput>
  }, "id" | "auditId">

  export type AuditHistoryOrderByWithAggregationInput = {
    id?: SortOrder
    websiteId?: SortOrder
    auditId?: SortOrder
    overallScore?: SortOrder
    seoScore?: SortOrder
    performanceScore?: SortOrder
    technicalSeoScore?: SortOrder
    accessibilityScore?: SortOrder
    linkHealthScore?: SortOrder
    pagesCrawled?: SortOrder
    totalIssues?: SortOrder
    recordedAt?: SortOrder
    _count?: AuditHistoryCountOrderByAggregateInput
    _avg?: AuditHistoryAvgOrderByAggregateInput
    _max?: AuditHistoryMaxOrderByAggregateInput
    _min?: AuditHistoryMinOrderByAggregateInput
    _sum?: AuditHistorySumOrderByAggregateInput
  }

  export type AuditHistoryScalarWhereWithAggregatesInput = {
    AND?: AuditHistoryScalarWhereWithAggregatesInput | AuditHistoryScalarWhereWithAggregatesInput[]
    OR?: AuditHistoryScalarWhereWithAggregatesInput[]
    NOT?: AuditHistoryScalarWhereWithAggregatesInput | AuditHistoryScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"AuditHistory"> | string
    websiteId?: StringWithAggregatesFilter<"AuditHistory"> | string
    auditId?: StringWithAggregatesFilter<"AuditHistory"> | string
    overallScore?: FloatWithAggregatesFilter<"AuditHistory"> | number
    seoScore?: FloatWithAggregatesFilter<"AuditHistory"> | number
    performanceScore?: FloatWithAggregatesFilter<"AuditHistory"> | number
    technicalSeoScore?: FloatWithAggregatesFilter<"AuditHistory"> | number
    accessibilityScore?: FloatWithAggregatesFilter<"AuditHistory"> | number
    linkHealthScore?: FloatWithAggregatesFilter<"AuditHistory"> | number
    pagesCrawled?: IntWithAggregatesFilter<"AuditHistory"> | number
    totalIssues?: IntWithAggregatesFilter<"AuditHistory"> | number
    recordedAt?: DateTimeWithAggregatesFilter<"AuditHistory"> | Date | string
  }

  export type ReportWhereInput = {
    AND?: ReportWhereInput | ReportWhereInput[]
    OR?: ReportWhereInput[]
    NOT?: ReportWhereInput | ReportWhereInput[]
    id?: StringFilter<"Report"> | string
    auditId?: StringFilter<"Report"> | string
    shareToken?: StringFilter<"Report"> | string
    isPublic?: BoolFilter<"Report"> | boolean
    expiresAt?: DateTimeNullableFilter<"Report"> | Date | string | null
    summaryJson?: JsonFilter<"Report">
    createdAt?: DateTimeFilter<"Report"> | Date | string
    audit?: XOR<AuditScalarRelationFilter, AuditWhereInput>
  }

  export type ReportOrderByWithRelationInput = {
    id?: SortOrder
    auditId?: SortOrder
    shareToken?: SortOrder
    isPublic?: SortOrder
    expiresAt?: SortOrderInput | SortOrder
    summaryJson?: SortOrder
    createdAt?: SortOrder
    audit?: AuditOrderByWithRelationInput
  }

  export type ReportWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    auditId?: string
    shareToken?: string
    AND?: ReportWhereInput | ReportWhereInput[]
    OR?: ReportWhereInput[]
    NOT?: ReportWhereInput | ReportWhereInput[]
    isPublic?: BoolFilter<"Report"> | boolean
    expiresAt?: DateTimeNullableFilter<"Report"> | Date | string | null
    summaryJson?: JsonFilter<"Report">
    createdAt?: DateTimeFilter<"Report"> | Date | string
    audit?: XOR<AuditScalarRelationFilter, AuditWhereInput>
  }, "id" | "auditId" | "shareToken">

  export type ReportOrderByWithAggregationInput = {
    id?: SortOrder
    auditId?: SortOrder
    shareToken?: SortOrder
    isPublic?: SortOrder
    expiresAt?: SortOrderInput | SortOrder
    summaryJson?: SortOrder
    createdAt?: SortOrder
    _count?: ReportCountOrderByAggregateInput
    _max?: ReportMaxOrderByAggregateInput
    _min?: ReportMinOrderByAggregateInput
  }

  export type ReportScalarWhereWithAggregatesInput = {
    AND?: ReportScalarWhereWithAggregatesInput | ReportScalarWhereWithAggregatesInput[]
    OR?: ReportScalarWhereWithAggregatesInput[]
    NOT?: ReportScalarWhereWithAggregatesInput | ReportScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Report"> | string
    auditId?: StringWithAggregatesFilter<"Report"> | string
    shareToken?: StringWithAggregatesFilter<"Report"> | string
    isPublic?: BoolWithAggregatesFilter<"Report"> | boolean
    expiresAt?: DateTimeNullableWithAggregatesFilter<"Report"> | Date | string | null
    summaryJson?: JsonWithAggregatesFilter<"Report">
    createdAt?: DateTimeWithAggregatesFilter<"Report"> | Date | string
  }

  export type UserCreateInput = {
    id?: string
    email: string
    passwordHash: string
    fullName: string
    companyName?: string | null
    agencyLogoUrl?: string | null
    brandPrimaryColor?: string
    reportFooterText?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    websites?: WebsiteCreateNestedManyWithoutUserInput
    audits?: AuditCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateInput = {
    id?: string
    email: string
    passwordHash: string
    fullName: string
    companyName?: string | null
    agencyLogoUrl?: string | null
    brandPrimaryColor?: string
    reportFooterText?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    websites?: WebsiteUncheckedCreateNestedManyWithoutUserInput
    audits?: AuditUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    companyName?: NullableStringFieldUpdateOperationsInput | string | null
    agencyLogoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    brandPrimaryColor?: StringFieldUpdateOperationsInput | string
    reportFooterText?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    websites?: WebsiteUpdateManyWithoutUserNestedInput
    audits?: AuditUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    companyName?: NullableStringFieldUpdateOperationsInput | string | null
    agencyLogoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    brandPrimaryColor?: StringFieldUpdateOperationsInput | string
    reportFooterText?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    websites?: WebsiteUncheckedUpdateManyWithoutUserNestedInput
    audits?: AuditUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateManyInput = {
    id?: string
    email: string
    passwordHash: string
    fullName: string
    companyName?: string | null
    agencyLogoUrl?: string | null
    brandPrimaryColor?: string
    reportFooterText?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    companyName?: NullableStringFieldUpdateOperationsInput | string | null
    agencyLogoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    brandPrimaryColor?: StringFieldUpdateOperationsInput | string
    reportFooterText?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    companyName?: NullableStringFieldUpdateOperationsInput | string | null
    agencyLogoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    brandPrimaryColor?: StringFieldUpdateOperationsInput | string
    reportFooterText?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WebsiteCreateInput = {
    id?: string
    domain: string
    baseUrl: string
    name?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutWebsitesInput
    audits?: AuditCreateNestedManyWithoutWebsiteInput
    auditHistories?: AuditHistoryCreateNestedManyWithoutWebsiteInput
  }

  export type WebsiteUncheckedCreateInput = {
    id?: string
    userId: string
    domain: string
    baseUrl: string
    name?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    audits?: AuditUncheckedCreateNestedManyWithoutWebsiteInput
    auditHistories?: AuditHistoryUncheckedCreateNestedManyWithoutWebsiteInput
  }

  export type WebsiteUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    domain?: StringFieldUpdateOperationsInput | string
    baseUrl?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutWebsitesNestedInput
    audits?: AuditUpdateManyWithoutWebsiteNestedInput
    auditHistories?: AuditHistoryUpdateManyWithoutWebsiteNestedInput
  }

  export type WebsiteUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    domain?: StringFieldUpdateOperationsInput | string
    baseUrl?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    audits?: AuditUncheckedUpdateManyWithoutWebsiteNestedInput
    auditHistories?: AuditHistoryUncheckedUpdateManyWithoutWebsiteNestedInput
  }

  export type WebsiteCreateManyInput = {
    id?: string
    userId: string
    domain: string
    baseUrl: string
    name?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WebsiteUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    domain?: StringFieldUpdateOperationsInput | string
    baseUrl?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WebsiteUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    domain?: StringFieldUpdateOperationsInput | string
    baseUrl?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditCreateInput = {
    id?: string
    targetUrl: string
    status?: $Enums.AuditStatus
    progress?: number
    currentStage?: string
    errorMessage?: string | null
    maxPages?: number
    maxDepth?: number
    pagesDiscovered?: number
    pagesCrawled?: number
    crawlDurationMs?: number | null
    overallScore?: number | null
    seoScore?: number | null
    performanceScore?: number | null
    technicalSeoScore?: number | null
    accessibilityScore?: number | null
    linkHealthScore?: number | null
    criticalIssuesCount?: number
    highIssuesCount?: number
    mediumIssuesCount?: number
    lowIssuesCount?: number
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutAuditsInput
    website: WebsiteCreateNestedOneWithoutAuditsInput
    crawledPages?: CrawledPageCreateNestedManyWithoutAuditInput
    seoIssues?: SEOIssueCreateNestedManyWithoutAuditInput
    brokenLinks?: BrokenLinkCreateNestedManyWithoutAuditInput
    performanceResults?: PerformanceResultCreateNestedManyWithoutAuditInput
    technicalSeoResults?: TechnicalSEOResultCreateNestedManyWithoutAuditInput
    accessibilityIssues?: AccessibilityIssueCreateNestedManyWithoutAuditInput
    auditHistory?: AuditHistoryCreateNestedOneWithoutAuditInput
    report?: ReportCreateNestedOneWithoutAuditInput
  }

  export type AuditUncheckedCreateInput = {
    id?: string
    userId: string
    websiteId: string
    targetUrl: string
    status?: $Enums.AuditStatus
    progress?: number
    currentStage?: string
    errorMessage?: string | null
    maxPages?: number
    maxDepth?: number
    pagesDiscovered?: number
    pagesCrawled?: number
    crawlDurationMs?: number | null
    overallScore?: number | null
    seoScore?: number | null
    performanceScore?: number | null
    technicalSeoScore?: number | null
    accessibilityScore?: number | null
    linkHealthScore?: number | null
    criticalIssuesCount?: number
    highIssuesCount?: number
    mediumIssuesCount?: number
    lowIssuesCount?: number
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    crawledPages?: CrawledPageUncheckedCreateNestedManyWithoutAuditInput
    seoIssues?: SEOIssueUncheckedCreateNestedManyWithoutAuditInput
    brokenLinks?: BrokenLinkUncheckedCreateNestedManyWithoutAuditInput
    performanceResults?: PerformanceResultUncheckedCreateNestedManyWithoutAuditInput
    technicalSeoResults?: TechnicalSEOResultUncheckedCreateNestedManyWithoutAuditInput
    accessibilityIssues?: AccessibilityIssueUncheckedCreateNestedManyWithoutAuditInput
    auditHistory?: AuditHistoryUncheckedCreateNestedOneWithoutAuditInput
    report?: ReportUncheckedCreateNestedOneWithoutAuditInput
  }

  export type AuditUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    targetUrl?: StringFieldUpdateOperationsInput | string
    status?: EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus
    progress?: IntFieldUpdateOperationsInput | number
    currentStage?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    maxPages?: IntFieldUpdateOperationsInput | number
    maxDepth?: IntFieldUpdateOperationsInput | number
    pagesDiscovered?: IntFieldUpdateOperationsInput | number
    pagesCrawled?: IntFieldUpdateOperationsInput | number
    crawlDurationMs?: NullableIntFieldUpdateOperationsInput | number | null
    overallScore?: NullableFloatFieldUpdateOperationsInput | number | null
    seoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    performanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    technicalSeoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    accessibilityScore?: NullableFloatFieldUpdateOperationsInput | number | null
    linkHealthScore?: NullableFloatFieldUpdateOperationsInput | number | null
    criticalIssuesCount?: IntFieldUpdateOperationsInput | number
    highIssuesCount?: IntFieldUpdateOperationsInput | number
    mediumIssuesCount?: IntFieldUpdateOperationsInput | number
    lowIssuesCount?: IntFieldUpdateOperationsInput | number
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutAuditsNestedInput
    website?: WebsiteUpdateOneRequiredWithoutAuditsNestedInput
    crawledPages?: CrawledPageUpdateManyWithoutAuditNestedInput
    seoIssues?: SEOIssueUpdateManyWithoutAuditNestedInput
    brokenLinks?: BrokenLinkUpdateManyWithoutAuditNestedInput
    performanceResults?: PerformanceResultUpdateManyWithoutAuditNestedInput
    technicalSeoResults?: TechnicalSEOResultUpdateManyWithoutAuditNestedInput
    accessibilityIssues?: AccessibilityIssueUpdateManyWithoutAuditNestedInput
    auditHistory?: AuditHistoryUpdateOneWithoutAuditNestedInput
    report?: ReportUpdateOneWithoutAuditNestedInput
  }

  export type AuditUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    websiteId?: StringFieldUpdateOperationsInput | string
    targetUrl?: StringFieldUpdateOperationsInput | string
    status?: EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus
    progress?: IntFieldUpdateOperationsInput | number
    currentStage?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    maxPages?: IntFieldUpdateOperationsInput | number
    maxDepth?: IntFieldUpdateOperationsInput | number
    pagesDiscovered?: IntFieldUpdateOperationsInput | number
    pagesCrawled?: IntFieldUpdateOperationsInput | number
    crawlDurationMs?: NullableIntFieldUpdateOperationsInput | number | null
    overallScore?: NullableFloatFieldUpdateOperationsInput | number | null
    seoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    performanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    technicalSeoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    accessibilityScore?: NullableFloatFieldUpdateOperationsInput | number | null
    linkHealthScore?: NullableFloatFieldUpdateOperationsInput | number | null
    criticalIssuesCount?: IntFieldUpdateOperationsInput | number
    highIssuesCount?: IntFieldUpdateOperationsInput | number
    mediumIssuesCount?: IntFieldUpdateOperationsInput | number
    lowIssuesCount?: IntFieldUpdateOperationsInput | number
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    crawledPages?: CrawledPageUncheckedUpdateManyWithoutAuditNestedInput
    seoIssues?: SEOIssueUncheckedUpdateManyWithoutAuditNestedInput
    brokenLinks?: BrokenLinkUncheckedUpdateManyWithoutAuditNestedInput
    performanceResults?: PerformanceResultUncheckedUpdateManyWithoutAuditNestedInput
    technicalSeoResults?: TechnicalSEOResultUncheckedUpdateManyWithoutAuditNestedInput
    accessibilityIssues?: AccessibilityIssueUncheckedUpdateManyWithoutAuditNestedInput
    auditHistory?: AuditHistoryUncheckedUpdateOneWithoutAuditNestedInput
    report?: ReportUncheckedUpdateOneWithoutAuditNestedInput
  }

  export type AuditCreateManyInput = {
    id?: string
    userId: string
    websiteId: string
    targetUrl: string
    status?: $Enums.AuditStatus
    progress?: number
    currentStage?: string
    errorMessage?: string | null
    maxPages?: number
    maxDepth?: number
    pagesDiscovered?: number
    pagesCrawled?: number
    crawlDurationMs?: number | null
    overallScore?: number | null
    seoScore?: number | null
    performanceScore?: number | null
    technicalSeoScore?: number | null
    accessibilityScore?: number | null
    linkHealthScore?: number | null
    criticalIssuesCount?: number
    highIssuesCount?: number
    mediumIssuesCount?: number
    lowIssuesCount?: number
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AuditUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    targetUrl?: StringFieldUpdateOperationsInput | string
    status?: EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus
    progress?: IntFieldUpdateOperationsInput | number
    currentStage?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    maxPages?: IntFieldUpdateOperationsInput | number
    maxDepth?: IntFieldUpdateOperationsInput | number
    pagesDiscovered?: IntFieldUpdateOperationsInput | number
    pagesCrawled?: IntFieldUpdateOperationsInput | number
    crawlDurationMs?: NullableIntFieldUpdateOperationsInput | number | null
    overallScore?: NullableFloatFieldUpdateOperationsInput | number | null
    seoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    performanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    technicalSeoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    accessibilityScore?: NullableFloatFieldUpdateOperationsInput | number | null
    linkHealthScore?: NullableFloatFieldUpdateOperationsInput | number | null
    criticalIssuesCount?: IntFieldUpdateOperationsInput | number
    highIssuesCount?: IntFieldUpdateOperationsInput | number
    mediumIssuesCount?: IntFieldUpdateOperationsInput | number
    lowIssuesCount?: IntFieldUpdateOperationsInput | number
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    websiteId?: StringFieldUpdateOperationsInput | string
    targetUrl?: StringFieldUpdateOperationsInput | string
    status?: EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus
    progress?: IntFieldUpdateOperationsInput | number
    currentStage?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    maxPages?: IntFieldUpdateOperationsInput | number
    maxDepth?: IntFieldUpdateOperationsInput | number
    pagesDiscovered?: IntFieldUpdateOperationsInput | number
    pagesCrawled?: IntFieldUpdateOperationsInput | number
    crawlDurationMs?: NullableIntFieldUpdateOperationsInput | number | null
    overallScore?: NullableFloatFieldUpdateOperationsInput | number | null
    seoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    performanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    technicalSeoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    accessibilityScore?: NullableFloatFieldUpdateOperationsInput | number | null
    linkHealthScore?: NullableFloatFieldUpdateOperationsInput | number | null
    criticalIssuesCount?: IntFieldUpdateOperationsInput | number
    highIssuesCount?: IntFieldUpdateOperationsInput | number
    mediumIssuesCount?: IntFieldUpdateOperationsInput | number
    lowIssuesCount?: IntFieldUpdateOperationsInput | number
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CrawledPageCreateInput = {
    id?: string
    url: string
    normalizedUrl: string
    depth?: number
    statusCode?: number | null
    redirectChain?: NullableJsonNullValueInput | InputJsonValue
    contentType?: string | null
    responseTimeMs?: number | null
    pageSizeBytes?: number | null
    title?: string | null
    metaDescription?: string | null
    canonicalUrl?: string | null
    robotsMeta?: string | null
    xRobotsTag?: string | null
    h1Tags?: CrawledPageCreateh1TagsInput | string[]
    h2Count?: number
    wordCount?: number
    imagesTotal?: number
    imagesMissingAlt?: number
    internalLinks?: number
    externalLinks?: number
    hasViewport?: boolean
    hasLangAttr?: boolean
    jsonLdValid?: boolean | null
    createdAt?: Date | string
    audit: AuditCreateNestedOneWithoutCrawledPagesInput
    seoIssues?: SEOIssueCreateNestedManyWithoutCrawledPageInput
  }

  export type CrawledPageUncheckedCreateInput = {
    id?: string
    auditId: string
    url: string
    normalizedUrl: string
    depth?: number
    statusCode?: number | null
    redirectChain?: NullableJsonNullValueInput | InputJsonValue
    contentType?: string | null
    responseTimeMs?: number | null
    pageSizeBytes?: number | null
    title?: string | null
    metaDescription?: string | null
    canonicalUrl?: string | null
    robotsMeta?: string | null
    xRobotsTag?: string | null
    h1Tags?: CrawledPageCreateh1TagsInput | string[]
    h2Count?: number
    wordCount?: number
    imagesTotal?: number
    imagesMissingAlt?: number
    internalLinks?: number
    externalLinks?: number
    hasViewport?: boolean
    hasLangAttr?: boolean
    jsonLdValid?: boolean | null
    createdAt?: Date | string
    seoIssues?: SEOIssueUncheckedCreateNestedManyWithoutCrawledPageInput
  }

  export type CrawledPageUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    normalizedUrl?: StringFieldUpdateOperationsInput | string
    depth?: IntFieldUpdateOperationsInput | number
    statusCode?: NullableIntFieldUpdateOperationsInput | number | null
    redirectChain?: NullableJsonNullValueInput | InputJsonValue
    contentType?: NullableStringFieldUpdateOperationsInput | string | null
    responseTimeMs?: NullableIntFieldUpdateOperationsInput | number | null
    pageSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    title?: NullableStringFieldUpdateOperationsInput | string | null
    metaDescription?: NullableStringFieldUpdateOperationsInput | string | null
    canonicalUrl?: NullableStringFieldUpdateOperationsInput | string | null
    robotsMeta?: NullableStringFieldUpdateOperationsInput | string | null
    xRobotsTag?: NullableStringFieldUpdateOperationsInput | string | null
    h1Tags?: CrawledPageUpdateh1TagsInput | string[]
    h2Count?: IntFieldUpdateOperationsInput | number
    wordCount?: IntFieldUpdateOperationsInput | number
    imagesTotal?: IntFieldUpdateOperationsInput | number
    imagesMissingAlt?: IntFieldUpdateOperationsInput | number
    internalLinks?: IntFieldUpdateOperationsInput | number
    externalLinks?: IntFieldUpdateOperationsInput | number
    hasViewport?: BoolFieldUpdateOperationsInput | boolean
    hasLangAttr?: BoolFieldUpdateOperationsInput | boolean
    jsonLdValid?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    audit?: AuditUpdateOneRequiredWithoutCrawledPagesNestedInput
    seoIssues?: SEOIssueUpdateManyWithoutCrawledPageNestedInput
  }

  export type CrawledPageUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    auditId?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    normalizedUrl?: StringFieldUpdateOperationsInput | string
    depth?: IntFieldUpdateOperationsInput | number
    statusCode?: NullableIntFieldUpdateOperationsInput | number | null
    redirectChain?: NullableJsonNullValueInput | InputJsonValue
    contentType?: NullableStringFieldUpdateOperationsInput | string | null
    responseTimeMs?: NullableIntFieldUpdateOperationsInput | number | null
    pageSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    title?: NullableStringFieldUpdateOperationsInput | string | null
    metaDescription?: NullableStringFieldUpdateOperationsInput | string | null
    canonicalUrl?: NullableStringFieldUpdateOperationsInput | string | null
    robotsMeta?: NullableStringFieldUpdateOperationsInput | string | null
    xRobotsTag?: NullableStringFieldUpdateOperationsInput | string | null
    h1Tags?: CrawledPageUpdateh1TagsInput | string[]
    h2Count?: IntFieldUpdateOperationsInput | number
    wordCount?: IntFieldUpdateOperationsInput | number
    imagesTotal?: IntFieldUpdateOperationsInput | number
    imagesMissingAlt?: IntFieldUpdateOperationsInput | number
    internalLinks?: IntFieldUpdateOperationsInput | number
    externalLinks?: IntFieldUpdateOperationsInput | number
    hasViewport?: BoolFieldUpdateOperationsInput | boolean
    hasLangAttr?: BoolFieldUpdateOperationsInput | boolean
    jsonLdValid?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    seoIssues?: SEOIssueUncheckedUpdateManyWithoutCrawledPageNestedInput
  }

  export type CrawledPageCreateManyInput = {
    id?: string
    auditId: string
    url: string
    normalizedUrl: string
    depth?: number
    statusCode?: number | null
    redirectChain?: NullableJsonNullValueInput | InputJsonValue
    contentType?: string | null
    responseTimeMs?: number | null
    pageSizeBytes?: number | null
    title?: string | null
    metaDescription?: string | null
    canonicalUrl?: string | null
    robotsMeta?: string | null
    xRobotsTag?: string | null
    h1Tags?: CrawledPageCreateh1TagsInput | string[]
    h2Count?: number
    wordCount?: number
    imagesTotal?: number
    imagesMissingAlt?: number
    internalLinks?: number
    externalLinks?: number
    hasViewport?: boolean
    hasLangAttr?: boolean
    jsonLdValid?: boolean | null
    createdAt?: Date | string
  }

  export type CrawledPageUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    normalizedUrl?: StringFieldUpdateOperationsInput | string
    depth?: IntFieldUpdateOperationsInput | number
    statusCode?: NullableIntFieldUpdateOperationsInput | number | null
    redirectChain?: NullableJsonNullValueInput | InputJsonValue
    contentType?: NullableStringFieldUpdateOperationsInput | string | null
    responseTimeMs?: NullableIntFieldUpdateOperationsInput | number | null
    pageSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    title?: NullableStringFieldUpdateOperationsInput | string | null
    metaDescription?: NullableStringFieldUpdateOperationsInput | string | null
    canonicalUrl?: NullableStringFieldUpdateOperationsInput | string | null
    robotsMeta?: NullableStringFieldUpdateOperationsInput | string | null
    xRobotsTag?: NullableStringFieldUpdateOperationsInput | string | null
    h1Tags?: CrawledPageUpdateh1TagsInput | string[]
    h2Count?: IntFieldUpdateOperationsInput | number
    wordCount?: IntFieldUpdateOperationsInput | number
    imagesTotal?: IntFieldUpdateOperationsInput | number
    imagesMissingAlt?: IntFieldUpdateOperationsInput | number
    internalLinks?: IntFieldUpdateOperationsInput | number
    externalLinks?: IntFieldUpdateOperationsInput | number
    hasViewport?: BoolFieldUpdateOperationsInput | boolean
    hasLangAttr?: BoolFieldUpdateOperationsInput | boolean
    jsonLdValid?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CrawledPageUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    auditId?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    normalizedUrl?: StringFieldUpdateOperationsInput | string
    depth?: IntFieldUpdateOperationsInput | number
    statusCode?: NullableIntFieldUpdateOperationsInput | number | null
    redirectChain?: NullableJsonNullValueInput | InputJsonValue
    contentType?: NullableStringFieldUpdateOperationsInput | string | null
    responseTimeMs?: NullableIntFieldUpdateOperationsInput | number | null
    pageSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    title?: NullableStringFieldUpdateOperationsInput | string | null
    metaDescription?: NullableStringFieldUpdateOperationsInput | string | null
    canonicalUrl?: NullableStringFieldUpdateOperationsInput | string | null
    robotsMeta?: NullableStringFieldUpdateOperationsInput | string | null
    xRobotsTag?: NullableStringFieldUpdateOperationsInput | string | null
    h1Tags?: CrawledPageUpdateh1TagsInput | string[]
    h2Count?: IntFieldUpdateOperationsInput | number
    wordCount?: IntFieldUpdateOperationsInput | number
    imagesTotal?: IntFieldUpdateOperationsInput | number
    imagesMissingAlt?: IntFieldUpdateOperationsInput | number
    internalLinks?: IntFieldUpdateOperationsInput | number
    externalLinks?: IntFieldUpdateOperationsInput | number
    hasViewport?: BoolFieldUpdateOperationsInput | boolean
    hasLangAttr?: BoolFieldUpdateOperationsInput | boolean
    jsonLdValid?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SEOIssueCreateInput = {
    id?: string
    category: string
    code: string
    title: string
    description: string
    affectedUrl: string
    severity: $Enums.IssueSeverity
    explanation: string
    recommendation: string
    isInconclusive?: boolean
    createdAt?: Date | string
    audit: AuditCreateNestedOneWithoutSeoIssuesInput
    crawledPage?: CrawledPageCreateNestedOneWithoutSeoIssuesInput
  }

  export type SEOIssueUncheckedCreateInput = {
    id?: string
    auditId: string
    crawledPageId?: string | null
    category: string
    code: string
    title: string
    description: string
    affectedUrl: string
    severity: $Enums.IssueSeverity
    explanation: string
    recommendation: string
    isInconclusive?: boolean
    createdAt?: Date | string
  }

  export type SEOIssueUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    affectedUrl?: StringFieldUpdateOperationsInput | string
    severity?: EnumIssueSeverityFieldUpdateOperationsInput | $Enums.IssueSeverity
    explanation?: StringFieldUpdateOperationsInput | string
    recommendation?: StringFieldUpdateOperationsInput | string
    isInconclusive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    audit?: AuditUpdateOneRequiredWithoutSeoIssuesNestedInput
    crawledPage?: CrawledPageUpdateOneWithoutSeoIssuesNestedInput
  }

  export type SEOIssueUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    auditId?: StringFieldUpdateOperationsInput | string
    crawledPageId?: NullableStringFieldUpdateOperationsInput | string | null
    category?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    affectedUrl?: StringFieldUpdateOperationsInput | string
    severity?: EnumIssueSeverityFieldUpdateOperationsInput | $Enums.IssueSeverity
    explanation?: StringFieldUpdateOperationsInput | string
    recommendation?: StringFieldUpdateOperationsInput | string
    isInconclusive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SEOIssueCreateManyInput = {
    id?: string
    auditId: string
    crawledPageId?: string | null
    category: string
    code: string
    title: string
    description: string
    affectedUrl: string
    severity: $Enums.IssueSeverity
    explanation: string
    recommendation: string
    isInconclusive?: boolean
    createdAt?: Date | string
  }

  export type SEOIssueUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    affectedUrl?: StringFieldUpdateOperationsInput | string
    severity?: EnumIssueSeverityFieldUpdateOperationsInput | $Enums.IssueSeverity
    explanation?: StringFieldUpdateOperationsInput | string
    recommendation?: StringFieldUpdateOperationsInput | string
    isInconclusive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SEOIssueUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    auditId?: StringFieldUpdateOperationsInput | string
    crawledPageId?: NullableStringFieldUpdateOperationsInput | string | null
    category?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    affectedUrl?: StringFieldUpdateOperationsInput | string
    severity?: EnumIssueSeverityFieldUpdateOperationsInput | $Enums.IssueSeverity
    explanation?: StringFieldUpdateOperationsInput | string
    recommendation?: StringFieldUpdateOperationsInput | string
    isInconclusive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BrokenLinkCreateInput = {
    id?: string
    sourceUrl: string
    destinationUrl: string
    anchorText?: string | null
    statusCode?: number | null
    errorReason?: string | null
    linkType: $Enums.LinkType
    redirectCount?: number
    severity: $Enums.IssueSeverity
    recommendation: string
    createdAt?: Date | string
    audit: AuditCreateNestedOneWithoutBrokenLinksInput
  }

  export type BrokenLinkUncheckedCreateInput = {
    id?: string
    auditId: string
    sourceUrl: string
    destinationUrl: string
    anchorText?: string | null
    statusCode?: number | null
    errorReason?: string | null
    linkType: $Enums.LinkType
    redirectCount?: number
    severity: $Enums.IssueSeverity
    recommendation: string
    createdAt?: Date | string
  }

  export type BrokenLinkUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    sourceUrl?: StringFieldUpdateOperationsInput | string
    destinationUrl?: StringFieldUpdateOperationsInput | string
    anchorText?: NullableStringFieldUpdateOperationsInput | string | null
    statusCode?: NullableIntFieldUpdateOperationsInput | number | null
    errorReason?: NullableStringFieldUpdateOperationsInput | string | null
    linkType?: EnumLinkTypeFieldUpdateOperationsInput | $Enums.LinkType
    redirectCount?: IntFieldUpdateOperationsInput | number
    severity?: EnumIssueSeverityFieldUpdateOperationsInput | $Enums.IssueSeverity
    recommendation?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    audit?: AuditUpdateOneRequiredWithoutBrokenLinksNestedInput
  }

  export type BrokenLinkUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    auditId?: StringFieldUpdateOperationsInput | string
    sourceUrl?: StringFieldUpdateOperationsInput | string
    destinationUrl?: StringFieldUpdateOperationsInput | string
    anchorText?: NullableStringFieldUpdateOperationsInput | string | null
    statusCode?: NullableIntFieldUpdateOperationsInput | number | null
    errorReason?: NullableStringFieldUpdateOperationsInput | string | null
    linkType?: EnumLinkTypeFieldUpdateOperationsInput | $Enums.LinkType
    redirectCount?: IntFieldUpdateOperationsInput | number
    severity?: EnumIssueSeverityFieldUpdateOperationsInput | $Enums.IssueSeverity
    recommendation?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BrokenLinkCreateManyInput = {
    id?: string
    auditId: string
    sourceUrl: string
    destinationUrl: string
    anchorText?: string | null
    statusCode?: number | null
    errorReason?: string | null
    linkType: $Enums.LinkType
    redirectCount?: number
    severity: $Enums.IssueSeverity
    recommendation: string
    createdAt?: Date | string
  }

  export type BrokenLinkUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    sourceUrl?: StringFieldUpdateOperationsInput | string
    destinationUrl?: StringFieldUpdateOperationsInput | string
    anchorText?: NullableStringFieldUpdateOperationsInput | string | null
    statusCode?: NullableIntFieldUpdateOperationsInput | number | null
    errorReason?: NullableStringFieldUpdateOperationsInput | string | null
    linkType?: EnumLinkTypeFieldUpdateOperationsInput | $Enums.LinkType
    redirectCount?: IntFieldUpdateOperationsInput | number
    severity?: EnumIssueSeverityFieldUpdateOperationsInput | $Enums.IssueSeverity
    recommendation?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BrokenLinkUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    auditId?: StringFieldUpdateOperationsInput | string
    sourceUrl?: StringFieldUpdateOperationsInput | string
    destinationUrl?: StringFieldUpdateOperationsInput | string
    anchorText?: NullableStringFieldUpdateOperationsInput | string | null
    statusCode?: NullableIntFieldUpdateOperationsInput | number | null
    errorReason?: NullableStringFieldUpdateOperationsInput | string | null
    linkType?: EnumLinkTypeFieldUpdateOperationsInput | $Enums.LinkType
    redirectCount?: IntFieldUpdateOperationsInput | number
    severity?: EnumIssueSeverityFieldUpdateOperationsInput | $Enums.IssueSeverity
    recommendation?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PerformanceResultCreateInput = {
    id?: string
    testedUrl: string
    formFactor: $Enums.DeviceFormFactor
    performanceScore?: number | null
    accessibilityScore?: number | null
    bestPracticesScore?: number | null
    seoScore?: number | null
    fcpMs?: number | null
    lcpMs?: number | null
    speedIndexMs?: number | null
    tbtMs?: number | null
    cls?: number | null
    pageWeightBytes?: number | null
    networkRequests?: number | null
    opportunities?: NullableJsonNullValueInput | InputJsonValue
    diagnostics?: NullableJsonNullValueInput | InputJsonValue
    disclaimer?: string
    createdAt?: Date | string
    audit: AuditCreateNestedOneWithoutPerformanceResultsInput
  }

  export type PerformanceResultUncheckedCreateInput = {
    id?: string
    auditId: string
    testedUrl: string
    formFactor: $Enums.DeviceFormFactor
    performanceScore?: number | null
    accessibilityScore?: number | null
    bestPracticesScore?: number | null
    seoScore?: number | null
    fcpMs?: number | null
    lcpMs?: number | null
    speedIndexMs?: number | null
    tbtMs?: number | null
    cls?: number | null
    pageWeightBytes?: number | null
    networkRequests?: number | null
    opportunities?: NullableJsonNullValueInput | InputJsonValue
    diagnostics?: NullableJsonNullValueInput | InputJsonValue
    disclaimer?: string
    createdAt?: Date | string
  }

  export type PerformanceResultUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    testedUrl?: StringFieldUpdateOperationsInput | string
    formFactor?: EnumDeviceFormFactorFieldUpdateOperationsInput | $Enums.DeviceFormFactor
    performanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    accessibilityScore?: NullableFloatFieldUpdateOperationsInput | number | null
    bestPracticesScore?: NullableFloatFieldUpdateOperationsInput | number | null
    seoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    fcpMs?: NullableFloatFieldUpdateOperationsInput | number | null
    lcpMs?: NullableFloatFieldUpdateOperationsInput | number | null
    speedIndexMs?: NullableFloatFieldUpdateOperationsInput | number | null
    tbtMs?: NullableFloatFieldUpdateOperationsInput | number | null
    cls?: NullableFloatFieldUpdateOperationsInput | number | null
    pageWeightBytes?: NullableIntFieldUpdateOperationsInput | number | null
    networkRequests?: NullableIntFieldUpdateOperationsInput | number | null
    opportunities?: NullableJsonNullValueInput | InputJsonValue
    diagnostics?: NullableJsonNullValueInput | InputJsonValue
    disclaimer?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    audit?: AuditUpdateOneRequiredWithoutPerformanceResultsNestedInput
  }

  export type PerformanceResultUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    auditId?: StringFieldUpdateOperationsInput | string
    testedUrl?: StringFieldUpdateOperationsInput | string
    formFactor?: EnumDeviceFormFactorFieldUpdateOperationsInput | $Enums.DeviceFormFactor
    performanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    accessibilityScore?: NullableFloatFieldUpdateOperationsInput | number | null
    bestPracticesScore?: NullableFloatFieldUpdateOperationsInput | number | null
    seoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    fcpMs?: NullableFloatFieldUpdateOperationsInput | number | null
    lcpMs?: NullableFloatFieldUpdateOperationsInput | number | null
    speedIndexMs?: NullableFloatFieldUpdateOperationsInput | number | null
    tbtMs?: NullableFloatFieldUpdateOperationsInput | number | null
    cls?: NullableFloatFieldUpdateOperationsInput | number | null
    pageWeightBytes?: NullableIntFieldUpdateOperationsInput | number | null
    networkRequests?: NullableIntFieldUpdateOperationsInput | number | null
    opportunities?: NullableJsonNullValueInput | InputJsonValue
    diagnostics?: NullableJsonNullValueInput | InputJsonValue
    disclaimer?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PerformanceResultCreateManyInput = {
    id?: string
    auditId: string
    testedUrl: string
    formFactor: $Enums.DeviceFormFactor
    performanceScore?: number | null
    accessibilityScore?: number | null
    bestPracticesScore?: number | null
    seoScore?: number | null
    fcpMs?: number | null
    lcpMs?: number | null
    speedIndexMs?: number | null
    tbtMs?: number | null
    cls?: number | null
    pageWeightBytes?: number | null
    networkRequests?: number | null
    opportunities?: NullableJsonNullValueInput | InputJsonValue
    diagnostics?: NullableJsonNullValueInput | InputJsonValue
    disclaimer?: string
    createdAt?: Date | string
  }

  export type PerformanceResultUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    testedUrl?: StringFieldUpdateOperationsInput | string
    formFactor?: EnumDeviceFormFactorFieldUpdateOperationsInput | $Enums.DeviceFormFactor
    performanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    accessibilityScore?: NullableFloatFieldUpdateOperationsInput | number | null
    bestPracticesScore?: NullableFloatFieldUpdateOperationsInput | number | null
    seoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    fcpMs?: NullableFloatFieldUpdateOperationsInput | number | null
    lcpMs?: NullableFloatFieldUpdateOperationsInput | number | null
    speedIndexMs?: NullableFloatFieldUpdateOperationsInput | number | null
    tbtMs?: NullableFloatFieldUpdateOperationsInput | number | null
    cls?: NullableFloatFieldUpdateOperationsInput | number | null
    pageWeightBytes?: NullableIntFieldUpdateOperationsInput | number | null
    networkRequests?: NullableIntFieldUpdateOperationsInput | number | null
    opportunities?: NullableJsonNullValueInput | InputJsonValue
    diagnostics?: NullableJsonNullValueInput | InputJsonValue
    disclaimer?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PerformanceResultUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    auditId?: StringFieldUpdateOperationsInput | string
    testedUrl?: StringFieldUpdateOperationsInput | string
    formFactor?: EnumDeviceFormFactorFieldUpdateOperationsInput | $Enums.DeviceFormFactor
    performanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    accessibilityScore?: NullableFloatFieldUpdateOperationsInput | number | null
    bestPracticesScore?: NullableFloatFieldUpdateOperationsInput | number | null
    seoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    fcpMs?: NullableFloatFieldUpdateOperationsInput | number | null
    lcpMs?: NullableFloatFieldUpdateOperationsInput | number | null
    speedIndexMs?: NullableFloatFieldUpdateOperationsInput | number | null
    tbtMs?: NullableFloatFieldUpdateOperationsInput | number | null
    cls?: NullableFloatFieldUpdateOperationsInput | number | null
    pageWeightBytes?: NullableIntFieldUpdateOperationsInput | number | null
    networkRequests?: NullableIntFieldUpdateOperationsInput | number | null
    opportunities?: NullableJsonNullValueInput | InputJsonValue
    diagnostics?: NullableJsonNullValueInput | InputJsonValue
    disclaimer?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TechnicalSEOResultCreateInput = {
    id?: string
    checkKey: string
    checkName: string
    status: $Enums.CheckStatus
    details: string
    explanation: string
    recommendation: string
    createdAt?: Date | string
    audit: AuditCreateNestedOneWithoutTechnicalSeoResultsInput
  }

  export type TechnicalSEOResultUncheckedCreateInput = {
    id?: string
    auditId: string
    checkKey: string
    checkName: string
    status: $Enums.CheckStatus
    details: string
    explanation: string
    recommendation: string
    createdAt?: Date | string
  }

  export type TechnicalSEOResultUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    checkKey?: StringFieldUpdateOperationsInput | string
    checkName?: StringFieldUpdateOperationsInput | string
    status?: EnumCheckStatusFieldUpdateOperationsInput | $Enums.CheckStatus
    details?: StringFieldUpdateOperationsInput | string
    explanation?: StringFieldUpdateOperationsInput | string
    recommendation?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    audit?: AuditUpdateOneRequiredWithoutTechnicalSeoResultsNestedInput
  }

  export type TechnicalSEOResultUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    auditId?: StringFieldUpdateOperationsInput | string
    checkKey?: StringFieldUpdateOperationsInput | string
    checkName?: StringFieldUpdateOperationsInput | string
    status?: EnumCheckStatusFieldUpdateOperationsInput | $Enums.CheckStatus
    details?: StringFieldUpdateOperationsInput | string
    explanation?: StringFieldUpdateOperationsInput | string
    recommendation?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TechnicalSEOResultCreateManyInput = {
    id?: string
    auditId: string
    checkKey: string
    checkName: string
    status: $Enums.CheckStatus
    details: string
    explanation: string
    recommendation: string
    createdAt?: Date | string
  }

  export type TechnicalSEOResultUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    checkKey?: StringFieldUpdateOperationsInput | string
    checkName?: StringFieldUpdateOperationsInput | string
    status?: EnumCheckStatusFieldUpdateOperationsInput | $Enums.CheckStatus
    details?: StringFieldUpdateOperationsInput | string
    explanation?: StringFieldUpdateOperationsInput | string
    recommendation?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TechnicalSEOResultUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    auditId?: StringFieldUpdateOperationsInput | string
    checkKey?: StringFieldUpdateOperationsInput | string
    checkName?: StringFieldUpdateOperationsInput | string
    status?: EnumCheckStatusFieldUpdateOperationsInput | $Enums.CheckStatus
    details?: StringFieldUpdateOperationsInput | string
    explanation?: StringFieldUpdateOperationsInput | string
    recommendation?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AccessibilityIssueCreateInput = {
    id?: string
    testedUrl: string
    ruleId: string
    impact: $Enums.IssueSeverity
    title: string
    description: string
    affectedElements: JsonNullValueInput | InputJsonValue
    nodesCount?: number
    recommendation: string
    createdAt?: Date | string
    audit: AuditCreateNestedOneWithoutAccessibilityIssuesInput
  }

  export type AccessibilityIssueUncheckedCreateInput = {
    id?: string
    auditId: string
    testedUrl: string
    ruleId: string
    impact: $Enums.IssueSeverity
    title: string
    description: string
    affectedElements: JsonNullValueInput | InputJsonValue
    nodesCount?: number
    recommendation: string
    createdAt?: Date | string
  }

  export type AccessibilityIssueUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    testedUrl?: StringFieldUpdateOperationsInput | string
    ruleId?: StringFieldUpdateOperationsInput | string
    impact?: EnumIssueSeverityFieldUpdateOperationsInput | $Enums.IssueSeverity
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    affectedElements?: JsonNullValueInput | InputJsonValue
    nodesCount?: IntFieldUpdateOperationsInput | number
    recommendation?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    audit?: AuditUpdateOneRequiredWithoutAccessibilityIssuesNestedInput
  }

  export type AccessibilityIssueUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    auditId?: StringFieldUpdateOperationsInput | string
    testedUrl?: StringFieldUpdateOperationsInput | string
    ruleId?: StringFieldUpdateOperationsInput | string
    impact?: EnumIssueSeverityFieldUpdateOperationsInput | $Enums.IssueSeverity
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    affectedElements?: JsonNullValueInput | InputJsonValue
    nodesCount?: IntFieldUpdateOperationsInput | number
    recommendation?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AccessibilityIssueCreateManyInput = {
    id?: string
    auditId: string
    testedUrl: string
    ruleId: string
    impact: $Enums.IssueSeverity
    title: string
    description: string
    affectedElements: JsonNullValueInput | InputJsonValue
    nodesCount?: number
    recommendation: string
    createdAt?: Date | string
  }

  export type AccessibilityIssueUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    testedUrl?: StringFieldUpdateOperationsInput | string
    ruleId?: StringFieldUpdateOperationsInput | string
    impact?: EnumIssueSeverityFieldUpdateOperationsInput | $Enums.IssueSeverity
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    affectedElements?: JsonNullValueInput | InputJsonValue
    nodesCount?: IntFieldUpdateOperationsInput | number
    recommendation?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AccessibilityIssueUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    auditId?: StringFieldUpdateOperationsInput | string
    testedUrl?: StringFieldUpdateOperationsInput | string
    ruleId?: StringFieldUpdateOperationsInput | string
    impact?: EnumIssueSeverityFieldUpdateOperationsInput | $Enums.IssueSeverity
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    affectedElements?: JsonNullValueInput | InputJsonValue
    nodesCount?: IntFieldUpdateOperationsInput | number
    recommendation?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditHistoryCreateInput = {
    id?: string
    overallScore: number
    seoScore: number
    performanceScore: number
    technicalSeoScore: number
    accessibilityScore: number
    linkHealthScore: number
    pagesCrawled: number
    totalIssues: number
    recordedAt?: Date | string
    website: WebsiteCreateNestedOneWithoutAuditHistoriesInput
    audit: AuditCreateNestedOneWithoutAuditHistoryInput
  }

  export type AuditHistoryUncheckedCreateInput = {
    id?: string
    websiteId: string
    auditId: string
    overallScore: number
    seoScore: number
    performanceScore: number
    technicalSeoScore: number
    accessibilityScore: number
    linkHealthScore: number
    pagesCrawled: number
    totalIssues: number
    recordedAt?: Date | string
  }

  export type AuditHistoryUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    overallScore?: FloatFieldUpdateOperationsInput | number
    seoScore?: FloatFieldUpdateOperationsInput | number
    performanceScore?: FloatFieldUpdateOperationsInput | number
    technicalSeoScore?: FloatFieldUpdateOperationsInput | number
    accessibilityScore?: FloatFieldUpdateOperationsInput | number
    linkHealthScore?: FloatFieldUpdateOperationsInput | number
    pagesCrawled?: IntFieldUpdateOperationsInput | number
    totalIssues?: IntFieldUpdateOperationsInput | number
    recordedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    website?: WebsiteUpdateOneRequiredWithoutAuditHistoriesNestedInput
    audit?: AuditUpdateOneRequiredWithoutAuditHistoryNestedInput
  }

  export type AuditHistoryUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    websiteId?: StringFieldUpdateOperationsInput | string
    auditId?: StringFieldUpdateOperationsInput | string
    overallScore?: FloatFieldUpdateOperationsInput | number
    seoScore?: FloatFieldUpdateOperationsInput | number
    performanceScore?: FloatFieldUpdateOperationsInput | number
    technicalSeoScore?: FloatFieldUpdateOperationsInput | number
    accessibilityScore?: FloatFieldUpdateOperationsInput | number
    linkHealthScore?: FloatFieldUpdateOperationsInput | number
    pagesCrawled?: IntFieldUpdateOperationsInput | number
    totalIssues?: IntFieldUpdateOperationsInput | number
    recordedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditHistoryCreateManyInput = {
    id?: string
    websiteId: string
    auditId: string
    overallScore: number
    seoScore: number
    performanceScore: number
    technicalSeoScore: number
    accessibilityScore: number
    linkHealthScore: number
    pagesCrawled: number
    totalIssues: number
    recordedAt?: Date | string
  }

  export type AuditHistoryUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    overallScore?: FloatFieldUpdateOperationsInput | number
    seoScore?: FloatFieldUpdateOperationsInput | number
    performanceScore?: FloatFieldUpdateOperationsInput | number
    technicalSeoScore?: FloatFieldUpdateOperationsInput | number
    accessibilityScore?: FloatFieldUpdateOperationsInput | number
    linkHealthScore?: FloatFieldUpdateOperationsInput | number
    pagesCrawled?: IntFieldUpdateOperationsInput | number
    totalIssues?: IntFieldUpdateOperationsInput | number
    recordedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditHistoryUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    websiteId?: StringFieldUpdateOperationsInput | string
    auditId?: StringFieldUpdateOperationsInput | string
    overallScore?: FloatFieldUpdateOperationsInput | number
    seoScore?: FloatFieldUpdateOperationsInput | number
    performanceScore?: FloatFieldUpdateOperationsInput | number
    technicalSeoScore?: FloatFieldUpdateOperationsInput | number
    accessibilityScore?: FloatFieldUpdateOperationsInput | number
    linkHealthScore?: FloatFieldUpdateOperationsInput | number
    pagesCrawled?: IntFieldUpdateOperationsInput | number
    totalIssues?: IntFieldUpdateOperationsInput | number
    recordedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ReportCreateInput = {
    id?: string
    shareToken?: string
    isPublic?: boolean
    expiresAt?: Date | string | null
    summaryJson: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    audit: AuditCreateNestedOneWithoutReportInput
  }

  export type ReportUncheckedCreateInput = {
    id?: string
    auditId: string
    shareToken?: string
    isPublic?: boolean
    expiresAt?: Date | string | null
    summaryJson: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type ReportUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    shareToken?: StringFieldUpdateOperationsInput | string
    isPublic?: BoolFieldUpdateOperationsInput | boolean
    expiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    summaryJson?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    audit?: AuditUpdateOneRequiredWithoutReportNestedInput
  }

  export type ReportUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    auditId?: StringFieldUpdateOperationsInput | string
    shareToken?: StringFieldUpdateOperationsInput | string
    isPublic?: BoolFieldUpdateOperationsInput | boolean
    expiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    summaryJson?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ReportCreateManyInput = {
    id?: string
    auditId: string
    shareToken?: string
    isPublic?: boolean
    expiresAt?: Date | string | null
    summaryJson: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type ReportUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    shareToken?: StringFieldUpdateOperationsInput | string
    isPublic?: BoolFieldUpdateOperationsInput | boolean
    expiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    summaryJson?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ReportUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    auditId?: StringFieldUpdateOperationsInput | string
    shareToken?: StringFieldUpdateOperationsInput | string
    isPublic?: BoolFieldUpdateOperationsInput | boolean
    expiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    summaryJson?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type WebsiteListRelationFilter = {
    every?: WebsiteWhereInput
    some?: WebsiteWhereInput
    none?: WebsiteWhereInput
  }

  export type AuditListRelationFilter = {
    every?: AuditWhereInput
    some?: AuditWhereInput
    none?: AuditWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type WebsiteOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AuditOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    fullName?: SortOrder
    companyName?: SortOrder
    agencyLogoUrl?: SortOrder
    brandPrimaryColor?: SortOrder
    reportFooterText?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    fullName?: SortOrder
    companyName?: SortOrder
    agencyLogoUrl?: SortOrder
    brandPrimaryColor?: SortOrder
    reportFooterText?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    fullName?: SortOrder
    companyName?: SortOrder
    agencyLogoUrl?: SortOrder
    brandPrimaryColor?: SortOrder
    reportFooterText?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type AuditHistoryListRelationFilter = {
    every?: AuditHistoryWhereInput
    some?: AuditHistoryWhereInput
    none?: AuditHistoryWhereInput
  }

  export type AuditHistoryOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type WebsiteUserIdDomainCompoundUniqueInput = {
    userId: string
    domain: string
  }

  export type WebsiteCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    domain?: SortOrder
    baseUrl?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WebsiteMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    domain?: SortOrder
    baseUrl?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WebsiteMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    domain?: SortOrder
    baseUrl?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type EnumAuditStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.AuditStatus | EnumAuditStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AuditStatus[] | ListEnumAuditStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AuditStatus[] | ListEnumAuditStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAuditStatusFilter<$PrismaModel> | $Enums.AuditStatus
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type FloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type WebsiteScalarRelationFilter = {
    is?: WebsiteWhereInput
    isNot?: WebsiteWhereInput
  }

  export type CrawledPageListRelationFilter = {
    every?: CrawledPageWhereInput
    some?: CrawledPageWhereInput
    none?: CrawledPageWhereInput
  }

  export type SEOIssueListRelationFilter = {
    every?: SEOIssueWhereInput
    some?: SEOIssueWhereInput
    none?: SEOIssueWhereInput
  }

  export type BrokenLinkListRelationFilter = {
    every?: BrokenLinkWhereInput
    some?: BrokenLinkWhereInput
    none?: BrokenLinkWhereInput
  }

  export type PerformanceResultListRelationFilter = {
    every?: PerformanceResultWhereInput
    some?: PerformanceResultWhereInput
    none?: PerformanceResultWhereInput
  }

  export type TechnicalSEOResultListRelationFilter = {
    every?: TechnicalSEOResultWhereInput
    some?: TechnicalSEOResultWhereInput
    none?: TechnicalSEOResultWhereInput
  }

  export type AccessibilityIssueListRelationFilter = {
    every?: AccessibilityIssueWhereInput
    some?: AccessibilityIssueWhereInput
    none?: AccessibilityIssueWhereInput
  }

  export type AuditHistoryNullableScalarRelationFilter = {
    is?: AuditHistoryWhereInput | null
    isNot?: AuditHistoryWhereInput | null
  }

  export type ReportNullableScalarRelationFilter = {
    is?: ReportWhereInput | null
    isNot?: ReportWhereInput | null
  }

  export type CrawledPageOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SEOIssueOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type BrokenLinkOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PerformanceResultOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TechnicalSEOResultOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AccessibilityIssueOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AuditCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    websiteId?: SortOrder
    targetUrl?: SortOrder
    status?: SortOrder
    progress?: SortOrder
    currentStage?: SortOrder
    errorMessage?: SortOrder
    maxPages?: SortOrder
    maxDepth?: SortOrder
    pagesDiscovered?: SortOrder
    pagesCrawled?: SortOrder
    crawlDurationMs?: SortOrder
    overallScore?: SortOrder
    seoScore?: SortOrder
    performanceScore?: SortOrder
    technicalSeoScore?: SortOrder
    accessibilityScore?: SortOrder
    linkHealthScore?: SortOrder
    criticalIssuesCount?: SortOrder
    highIssuesCount?: SortOrder
    mediumIssuesCount?: SortOrder
    lowIssuesCount?: SortOrder
    startedAt?: SortOrder
    completedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AuditAvgOrderByAggregateInput = {
    progress?: SortOrder
    maxPages?: SortOrder
    maxDepth?: SortOrder
    pagesDiscovered?: SortOrder
    pagesCrawled?: SortOrder
    crawlDurationMs?: SortOrder
    overallScore?: SortOrder
    seoScore?: SortOrder
    performanceScore?: SortOrder
    technicalSeoScore?: SortOrder
    accessibilityScore?: SortOrder
    linkHealthScore?: SortOrder
    criticalIssuesCount?: SortOrder
    highIssuesCount?: SortOrder
    mediumIssuesCount?: SortOrder
    lowIssuesCount?: SortOrder
  }

  export type AuditMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    websiteId?: SortOrder
    targetUrl?: SortOrder
    status?: SortOrder
    progress?: SortOrder
    currentStage?: SortOrder
    errorMessage?: SortOrder
    maxPages?: SortOrder
    maxDepth?: SortOrder
    pagesDiscovered?: SortOrder
    pagesCrawled?: SortOrder
    crawlDurationMs?: SortOrder
    overallScore?: SortOrder
    seoScore?: SortOrder
    performanceScore?: SortOrder
    technicalSeoScore?: SortOrder
    accessibilityScore?: SortOrder
    linkHealthScore?: SortOrder
    criticalIssuesCount?: SortOrder
    highIssuesCount?: SortOrder
    mediumIssuesCount?: SortOrder
    lowIssuesCount?: SortOrder
    startedAt?: SortOrder
    completedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AuditMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    websiteId?: SortOrder
    targetUrl?: SortOrder
    status?: SortOrder
    progress?: SortOrder
    currentStage?: SortOrder
    errorMessage?: SortOrder
    maxPages?: SortOrder
    maxDepth?: SortOrder
    pagesDiscovered?: SortOrder
    pagesCrawled?: SortOrder
    crawlDurationMs?: SortOrder
    overallScore?: SortOrder
    seoScore?: SortOrder
    performanceScore?: SortOrder
    technicalSeoScore?: SortOrder
    accessibilityScore?: SortOrder
    linkHealthScore?: SortOrder
    criticalIssuesCount?: SortOrder
    highIssuesCount?: SortOrder
    mediumIssuesCount?: SortOrder
    lowIssuesCount?: SortOrder
    startedAt?: SortOrder
    completedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AuditSumOrderByAggregateInput = {
    progress?: SortOrder
    maxPages?: SortOrder
    maxDepth?: SortOrder
    pagesDiscovered?: SortOrder
    pagesCrawled?: SortOrder
    crawlDurationMs?: SortOrder
    overallScore?: SortOrder
    seoScore?: SortOrder
    performanceScore?: SortOrder
    technicalSeoScore?: SortOrder
    accessibilityScore?: SortOrder
    linkHealthScore?: SortOrder
    criticalIssuesCount?: SortOrder
    highIssuesCount?: SortOrder
    mediumIssuesCount?: SortOrder
    lowIssuesCount?: SortOrder
  }

  export type EnumAuditStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AuditStatus | EnumAuditStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AuditStatus[] | ListEnumAuditStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AuditStatus[] | ListEnumAuditStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAuditStatusWithAggregatesFilter<$PrismaModel> | $Enums.AuditStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAuditStatusFilter<$PrismaModel>
    _max?: NestedEnumAuditStatusFilter<$PrismaModel>
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type FloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }
  export type JsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type StringNullableListFilter<$PrismaModel = never> = {
    equals?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    has?: string | StringFieldRefInput<$PrismaModel> | null
    hasEvery?: string[] | ListStringFieldRefInput<$PrismaModel>
    hasSome?: string[] | ListStringFieldRefInput<$PrismaModel>
    isEmpty?: boolean
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type BoolNullableFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableFilter<$PrismaModel> | boolean | null
  }

  export type AuditScalarRelationFilter = {
    is?: AuditWhereInput
    isNot?: AuditWhereInput
  }

  export type CrawledPageAuditIdNormalizedUrlCompoundUniqueInput = {
    auditId: string
    normalizedUrl: string
  }

  export type CrawledPageCountOrderByAggregateInput = {
    id?: SortOrder
    auditId?: SortOrder
    url?: SortOrder
    normalizedUrl?: SortOrder
    depth?: SortOrder
    statusCode?: SortOrder
    redirectChain?: SortOrder
    contentType?: SortOrder
    responseTimeMs?: SortOrder
    pageSizeBytes?: SortOrder
    title?: SortOrder
    metaDescription?: SortOrder
    canonicalUrl?: SortOrder
    robotsMeta?: SortOrder
    xRobotsTag?: SortOrder
    h1Tags?: SortOrder
    h2Count?: SortOrder
    wordCount?: SortOrder
    imagesTotal?: SortOrder
    imagesMissingAlt?: SortOrder
    internalLinks?: SortOrder
    externalLinks?: SortOrder
    hasViewport?: SortOrder
    hasLangAttr?: SortOrder
    jsonLdValid?: SortOrder
    createdAt?: SortOrder
  }

  export type CrawledPageAvgOrderByAggregateInput = {
    depth?: SortOrder
    statusCode?: SortOrder
    responseTimeMs?: SortOrder
    pageSizeBytes?: SortOrder
    h2Count?: SortOrder
    wordCount?: SortOrder
    imagesTotal?: SortOrder
    imagesMissingAlt?: SortOrder
    internalLinks?: SortOrder
    externalLinks?: SortOrder
  }

  export type CrawledPageMaxOrderByAggregateInput = {
    id?: SortOrder
    auditId?: SortOrder
    url?: SortOrder
    normalizedUrl?: SortOrder
    depth?: SortOrder
    statusCode?: SortOrder
    contentType?: SortOrder
    responseTimeMs?: SortOrder
    pageSizeBytes?: SortOrder
    title?: SortOrder
    metaDescription?: SortOrder
    canonicalUrl?: SortOrder
    robotsMeta?: SortOrder
    xRobotsTag?: SortOrder
    h2Count?: SortOrder
    wordCount?: SortOrder
    imagesTotal?: SortOrder
    imagesMissingAlt?: SortOrder
    internalLinks?: SortOrder
    externalLinks?: SortOrder
    hasViewport?: SortOrder
    hasLangAttr?: SortOrder
    jsonLdValid?: SortOrder
    createdAt?: SortOrder
  }

  export type CrawledPageMinOrderByAggregateInput = {
    id?: SortOrder
    auditId?: SortOrder
    url?: SortOrder
    normalizedUrl?: SortOrder
    depth?: SortOrder
    statusCode?: SortOrder
    contentType?: SortOrder
    responseTimeMs?: SortOrder
    pageSizeBytes?: SortOrder
    title?: SortOrder
    metaDescription?: SortOrder
    canonicalUrl?: SortOrder
    robotsMeta?: SortOrder
    xRobotsTag?: SortOrder
    h2Count?: SortOrder
    wordCount?: SortOrder
    imagesTotal?: SortOrder
    imagesMissingAlt?: SortOrder
    internalLinks?: SortOrder
    externalLinks?: SortOrder
    hasViewport?: SortOrder
    hasLangAttr?: SortOrder
    jsonLdValid?: SortOrder
    createdAt?: SortOrder
  }

  export type CrawledPageSumOrderByAggregateInput = {
    depth?: SortOrder
    statusCode?: SortOrder
    responseTimeMs?: SortOrder
    pageSizeBytes?: SortOrder
    h2Count?: SortOrder
    wordCount?: SortOrder
    imagesTotal?: SortOrder
    imagesMissingAlt?: SortOrder
    internalLinks?: SortOrder
    externalLinks?: SortOrder
  }
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type BoolNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableWithAggregatesFilter<$PrismaModel> | boolean | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedBoolNullableFilter<$PrismaModel>
    _max?: NestedBoolNullableFilter<$PrismaModel>
  }

  export type EnumIssueSeverityFilter<$PrismaModel = never> = {
    equals?: $Enums.IssueSeverity | EnumIssueSeverityFieldRefInput<$PrismaModel>
    in?: $Enums.IssueSeverity[] | ListEnumIssueSeverityFieldRefInput<$PrismaModel>
    notIn?: $Enums.IssueSeverity[] | ListEnumIssueSeverityFieldRefInput<$PrismaModel>
    not?: NestedEnumIssueSeverityFilter<$PrismaModel> | $Enums.IssueSeverity
  }

  export type CrawledPageNullableScalarRelationFilter = {
    is?: CrawledPageWhereInput | null
    isNot?: CrawledPageWhereInput | null
  }

  export type SEOIssueCountOrderByAggregateInput = {
    id?: SortOrder
    auditId?: SortOrder
    crawledPageId?: SortOrder
    category?: SortOrder
    code?: SortOrder
    title?: SortOrder
    description?: SortOrder
    affectedUrl?: SortOrder
    severity?: SortOrder
    explanation?: SortOrder
    recommendation?: SortOrder
    isInconclusive?: SortOrder
    createdAt?: SortOrder
  }

  export type SEOIssueMaxOrderByAggregateInput = {
    id?: SortOrder
    auditId?: SortOrder
    crawledPageId?: SortOrder
    category?: SortOrder
    code?: SortOrder
    title?: SortOrder
    description?: SortOrder
    affectedUrl?: SortOrder
    severity?: SortOrder
    explanation?: SortOrder
    recommendation?: SortOrder
    isInconclusive?: SortOrder
    createdAt?: SortOrder
  }

  export type SEOIssueMinOrderByAggregateInput = {
    id?: SortOrder
    auditId?: SortOrder
    crawledPageId?: SortOrder
    category?: SortOrder
    code?: SortOrder
    title?: SortOrder
    description?: SortOrder
    affectedUrl?: SortOrder
    severity?: SortOrder
    explanation?: SortOrder
    recommendation?: SortOrder
    isInconclusive?: SortOrder
    createdAt?: SortOrder
  }

  export type EnumIssueSeverityWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.IssueSeverity | EnumIssueSeverityFieldRefInput<$PrismaModel>
    in?: $Enums.IssueSeverity[] | ListEnumIssueSeverityFieldRefInput<$PrismaModel>
    notIn?: $Enums.IssueSeverity[] | ListEnumIssueSeverityFieldRefInput<$PrismaModel>
    not?: NestedEnumIssueSeverityWithAggregatesFilter<$PrismaModel> | $Enums.IssueSeverity
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumIssueSeverityFilter<$PrismaModel>
    _max?: NestedEnumIssueSeverityFilter<$PrismaModel>
  }

  export type EnumLinkTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.LinkType | EnumLinkTypeFieldRefInput<$PrismaModel>
    in?: $Enums.LinkType[] | ListEnumLinkTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.LinkType[] | ListEnumLinkTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumLinkTypeFilter<$PrismaModel> | $Enums.LinkType
  }

  export type BrokenLinkCountOrderByAggregateInput = {
    id?: SortOrder
    auditId?: SortOrder
    sourceUrl?: SortOrder
    destinationUrl?: SortOrder
    anchorText?: SortOrder
    statusCode?: SortOrder
    errorReason?: SortOrder
    linkType?: SortOrder
    redirectCount?: SortOrder
    severity?: SortOrder
    recommendation?: SortOrder
    createdAt?: SortOrder
  }

  export type BrokenLinkAvgOrderByAggregateInput = {
    statusCode?: SortOrder
    redirectCount?: SortOrder
  }

  export type BrokenLinkMaxOrderByAggregateInput = {
    id?: SortOrder
    auditId?: SortOrder
    sourceUrl?: SortOrder
    destinationUrl?: SortOrder
    anchorText?: SortOrder
    statusCode?: SortOrder
    errorReason?: SortOrder
    linkType?: SortOrder
    redirectCount?: SortOrder
    severity?: SortOrder
    recommendation?: SortOrder
    createdAt?: SortOrder
  }

  export type BrokenLinkMinOrderByAggregateInput = {
    id?: SortOrder
    auditId?: SortOrder
    sourceUrl?: SortOrder
    destinationUrl?: SortOrder
    anchorText?: SortOrder
    statusCode?: SortOrder
    errorReason?: SortOrder
    linkType?: SortOrder
    redirectCount?: SortOrder
    severity?: SortOrder
    recommendation?: SortOrder
    createdAt?: SortOrder
  }

  export type BrokenLinkSumOrderByAggregateInput = {
    statusCode?: SortOrder
    redirectCount?: SortOrder
  }

  export type EnumLinkTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.LinkType | EnumLinkTypeFieldRefInput<$PrismaModel>
    in?: $Enums.LinkType[] | ListEnumLinkTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.LinkType[] | ListEnumLinkTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumLinkTypeWithAggregatesFilter<$PrismaModel> | $Enums.LinkType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumLinkTypeFilter<$PrismaModel>
    _max?: NestedEnumLinkTypeFilter<$PrismaModel>
  }

  export type EnumDeviceFormFactorFilter<$PrismaModel = never> = {
    equals?: $Enums.DeviceFormFactor | EnumDeviceFormFactorFieldRefInput<$PrismaModel>
    in?: $Enums.DeviceFormFactor[] | ListEnumDeviceFormFactorFieldRefInput<$PrismaModel>
    notIn?: $Enums.DeviceFormFactor[] | ListEnumDeviceFormFactorFieldRefInput<$PrismaModel>
    not?: NestedEnumDeviceFormFactorFilter<$PrismaModel> | $Enums.DeviceFormFactor
  }

  export type PerformanceResultCountOrderByAggregateInput = {
    id?: SortOrder
    auditId?: SortOrder
    testedUrl?: SortOrder
    formFactor?: SortOrder
    performanceScore?: SortOrder
    accessibilityScore?: SortOrder
    bestPracticesScore?: SortOrder
    seoScore?: SortOrder
    fcpMs?: SortOrder
    lcpMs?: SortOrder
    speedIndexMs?: SortOrder
    tbtMs?: SortOrder
    cls?: SortOrder
    pageWeightBytes?: SortOrder
    networkRequests?: SortOrder
    opportunities?: SortOrder
    diagnostics?: SortOrder
    disclaimer?: SortOrder
    createdAt?: SortOrder
  }

  export type PerformanceResultAvgOrderByAggregateInput = {
    performanceScore?: SortOrder
    accessibilityScore?: SortOrder
    bestPracticesScore?: SortOrder
    seoScore?: SortOrder
    fcpMs?: SortOrder
    lcpMs?: SortOrder
    speedIndexMs?: SortOrder
    tbtMs?: SortOrder
    cls?: SortOrder
    pageWeightBytes?: SortOrder
    networkRequests?: SortOrder
  }

  export type PerformanceResultMaxOrderByAggregateInput = {
    id?: SortOrder
    auditId?: SortOrder
    testedUrl?: SortOrder
    formFactor?: SortOrder
    performanceScore?: SortOrder
    accessibilityScore?: SortOrder
    bestPracticesScore?: SortOrder
    seoScore?: SortOrder
    fcpMs?: SortOrder
    lcpMs?: SortOrder
    speedIndexMs?: SortOrder
    tbtMs?: SortOrder
    cls?: SortOrder
    pageWeightBytes?: SortOrder
    networkRequests?: SortOrder
    disclaimer?: SortOrder
    createdAt?: SortOrder
  }

  export type PerformanceResultMinOrderByAggregateInput = {
    id?: SortOrder
    auditId?: SortOrder
    testedUrl?: SortOrder
    formFactor?: SortOrder
    performanceScore?: SortOrder
    accessibilityScore?: SortOrder
    bestPracticesScore?: SortOrder
    seoScore?: SortOrder
    fcpMs?: SortOrder
    lcpMs?: SortOrder
    speedIndexMs?: SortOrder
    tbtMs?: SortOrder
    cls?: SortOrder
    pageWeightBytes?: SortOrder
    networkRequests?: SortOrder
    disclaimer?: SortOrder
    createdAt?: SortOrder
  }

  export type PerformanceResultSumOrderByAggregateInput = {
    performanceScore?: SortOrder
    accessibilityScore?: SortOrder
    bestPracticesScore?: SortOrder
    seoScore?: SortOrder
    fcpMs?: SortOrder
    lcpMs?: SortOrder
    speedIndexMs?: SortOrder
    tbtMs?: SortOrder
    cls?: SortOrder
    pageWeightBytes?: SortOrder
    networkRequests?: SortOrder
  }

  export type EnumDeviceFormFactorWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.DeviceFormFactor | EnumDeviceFormFactorFieldRefInput<$PrismaModel>
    in?: $Enums.DeviceFormFactor[] | ListEnumDeviceFormFactorFieldRefInput<$PrismaModel>
    notIn?: $Enums.DeviceFormFactor[] | ListEnumDeviceFormFactorFieldRefInput<$PrismaModel>
    not?: NestedEnumDeviceFormFactorWithAggregatesFilter<$PrismaModel> | $Enums.DeviceFormFactor
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumDeviceFormFactorFilter<$PrismaModel>
    _max?: NestedEnumDeviceFormFactorFilter<$PrismaModel>
  }

  export type EnumCheckStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.CheckStatus | EnumCheckStatusFieldRefInput<$PrismaModel>
    in?: $Enums.CheckStatus[] | ListEnumCheckStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.CheckStatus[] | ListEnumCheckStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumCheckStatusFilter<$PrismaModel> | $Enums.CheckStatus
  }

  export type TechnicalSEOResultCountOrderByAggregateInput = {
    id?: SortOrder
    auditId?: SortOrder
    checkKey?: SortOrder
    checkName?: SortOrder
    status?: SortOrder
    details?: SortOrder
    explanation?: SortOrder
    recommendation?: SortOrder
    createdAt?: SortOrder
  }

  export type TechnicalSEOResultMaxOrderByAggregateInput = {
    id?: SortOrder
    auditId?: SortOrder
    checkKey?: SortOrder
    checkName?: SortOrder
    status?: SortOrder
    details?: SortOrder
    explanation?: SortOrder
    recommendation?: SortOrder
    createdAt?: SortOrder
  }

  export type TechnicalSEOResultMinOrderByAggregateInput = {
    id?: SortOrder
    auditId?: SortOrder
    checkKey?: SortOrder
    checkName?: SortOrder
    status?: SortOrder
    details?: SortOrder
    explanation?: SortOrder
    recommendation?: SortOrder
    createdAt?: SortOrder
  }

  export type EnumCheckStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.CheckStatus | EnumCheckStatusFieldRefInput<$PrismaModel>
    in?: $Enums.CheckStatus[] | ListEnumCheckStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.CheckStatus[] | ListEnumCheckStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumCheckStatusWithAggregatesFilter<$PrismaModel> | $Enums.CheckStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumCheckStatusFilter<$PrismaModel>
    _max?: NestedEnumCheckStatusFilter<$PrismaModel>
  }
  export type JsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>

  export type JsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type AccessibilityIssueCountOrderByAggregateInput = {
    id?: SortOrder
    auditId?: SortOrder
    testedUrl?: SortOrder
    ruleId?: SortOrder
    impact?: SortOrder
    title?: SortOrder
    description?: SortOrder
    affectedElements?: SortOrder
    nodesCount?: SortOrder
    recommendation?: SortOrder
    createdAt?: SortOrder
  }

  export type AccessibilityIssueAvgOrderByAggregateInput = {
    nodesCount?: SortOrder
  }

  export type AccessibilityIssueMaxOrderByAggregateInput = {
    id?: SortOrder
    auditId?: SortOrder
    testedUrl?: SortOrder
    ruleId?: SortOrder
    impact?: SortOrder
    title?: SortOrder
    description?: SortOrder
    nodesCount?: SortOrder
    recommendation?: SortOrder
    createdAt?: SortOrder
  }

  export type AccessibilityIssueMinOrderByAggregateInput = {
    id?: SortOrder
    auditId?: SortOrder
    testedUrl?: SortOrder
    ruleId?: SortOrder
    impact?: SortOrder
    title?: SortOrder
    description?: SortOrder
    nodesCount?: SortOrder
    recommendation?: SortOrder
    createdAt?: SortOrder
  }

  export type AccessibilityIssueSumOrderByAggregateInput = {
    nodesCount?: SortOrder
  }
  export type JsonWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedJsonFilter<$PrismaModel>
    _max?: NestedJsonFilter<$PrismaModel>
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type AuditHistoryCountOrderByAggregateInput = {
    id?: SortOrder
    websiteId?: SortOrder
    auditId?: SortOrder
    overallScore?: SortOrder
    seoScore?: SortOrder
    performanceScore?: SortOrder
    technicalSeoScore?: SortOrder
    accessibilityScore?: SortOrder
    linkHealthScore?: SortOrder
    pagesCrawled?: SortOrder
    totalIssues?: SortOrder
    recordedAt?: SortOrder
  }

  export type AuditHistoryAvgOrderByAggregateInput = {
    overallScore?: SortOrder
    seoScore?: SortOrder
    performanceScore?: SortOrder
    technicalSeoScore?: SortOrder
    accessibilityScore?: SortOrder
    linkHealthScore?: SortOrder
    pagesCrawled?: SortOrder
    totalIssues?: SortOrder
  }

  export type AuditHistoryMaxOrderByAggregateInput = {
    id?: SortOrder
    websiteId?: SortOrder
    auditId?: SortOrder
    overallScore?: SortOrder
    seoScore?: SortOrder
    performanceScore?: SortOrder
    technicalSeoScore?: SortOrder
    accessibilityScore?: SortOrder
    linkHealthScore?: SortOrder
    pagesCrawled?: SortOrder
    totalIssues?: SortOrder
    recordedAt?: SortOrder
  }

  export type AuditHistoryMinOrderByAggregateInput = {
    id?: SortOrder
    websiteId?: SortOrder
    auditId?: SortOrder
    overallScore?: SortOrder
    seoScore?: SortOrder
    performanceScore?: SortOrder
    technicalSeoScore?: SortOrder
    accessibilityScore?: SortOrder
    linkHealthScore?: SortOrder
    pagesCrawled?: SortOrder
    totalIssues?: SortOrder
    recordedAt?: SortOrder
  }

  export type AuditHistorySumOrderByAggregateInput = {
    overallScore?: SortOrder
    seoScore?: SortOrder
    performanceScore?: SortOrder
    technicalSeoScore?: SortOrder
    accessibilityScore?: SortOrder
    linkHealthScore?: SortOrder
    pagesCrawled?: SortOrder
    totalIssues?: SortOrder
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type ReportCountOrderByAggregateInput = {
    id?: SortOrder
    auditId?: SortOrder
    shareToken?: SortOrder
    isPublic?: SortOrder
    expiresAt?: SortOrder
    summaryJson?: SortOrder
    createdAt?: SortOrder
  }

  export type ReportMaxOrderByAggregateInput = {
    id?: SortOrder
    auditId?: SortOrder
    shareToken?: SortOrder
    isPublic?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
  }

  export type ReportMinOrderByAggregateInput = {
    id?: SortOrder
    auditId?: SortOrder
    shareToken?: SortOrder
    isPublic?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
  }

  export type WebsiteCreateNestedManyWithoutUserInput = {
    create?: XOR<WebsiteCreateWithoutUserInput, WebsiteUncheckedCreateWithoutUserInput> | WebsiteCreateWithoutUserInput[] | WebsiteUncheckedCreateWithoutUserInput[]
    connectOrCreate?: WebsiteCreateOrConnectWithoutUserInput | WebsiteCreateOrConnectWithoutUserInput[]
    createMany?: WebsiteCreateManyUserInputEnvelope
    connect?: WebsiteWhereUniqueInput | WebsiteWhereUniqueInput[]
  }

  export type AuditCreateNestedManyWithoutUserInput = {
    create?: XOR<AuditCreateWithoutUserInput, AuditUncheckedCreateWithoutUserInput> | AuditCreateWithoutUserInput[] | AuditUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AuditCreateOrConnectWithoutUserInput | AuditCreateOrConnectWithoutUserInput[]
    createMany?: AuditCreateManyUserInputEnvelope
    connect?: AuditWhereUniqueInput | AuditWhereUniqueInput[]
  }

  export type WebsiteUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<WebsiteCreateWithoutUserInput, WebsiteUncheckedCreateWithoutUserInput> | WebsiteCreateWithoutUserInput[] | WebsiteUncheckedCreateWithoutUserInput[]
    connectOrCreate?: WebsiteCreateOrConnectWithoutUserInput | WebsiteCreateOrConnectWithoutUserInput[]
    createMany?: WebsiteCreateManyUserInputEnvelope
    connect?: WebsiteWhereUniqueInput | WebsiteWhereUniqueInput[]
  }

  export type AuditUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<AuditCreateWithoutUserInput, AuditUncheckedCreateWithoutUserInput> | AuditCreateWithoutUserInput[] | AuditUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AuditCreateOrConnectWithoutUserInput | AuditCreateOrConnectWithoutUserInput[]
    createMany?: AuditCreateManyUserInputEnvelope
    connect?: AuditWhereUniqueInput | AuditWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type WebsiteUpdateManyWithoutUserNestedInput = {
    create?: XOR<WebsiteCreateWithoutUserInput, WebsiteUncheckedCreateWithoutUserInput> | WebsiteCreateWithoutUserInput[] | WebsiteUncheckedCreateWithoutUserInput[]
    connectOrCreate?: WebsiteCreateOrConnectWithoutUserInput | WebsiteCreateOrConnectWithoutUserInput[]
    upsert?: WebsiteUpsertWithWhereUniqueWithoutUserInput | WebsiteUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: WebsiteCreateManyUserInputEnvelope
    set?: WebsiteWhereUniqueInput | WebsiteWhereUniqueInput[]
    disconnect?: WebsiteWhereUniqueInput | WebsiteWhereUniqueInput[]
    delete?: WebsiteWhereUniqueInput | WebsiteWhereUniqueInput[]
    connect?: WebsiteWhereUniqueInput | WebsiteWhereUniqueInput[]
    update?: WebsiteUpdateWithWhereUniqueWithoutUserInput | WebsiteUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: WebsiteUpdateManyWithWhereWithoutUserInput | WebsiteUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: WebsiteScalarWhereInput | WebsiteScalarWhereInput[]
  }

  export type AuditUpdateManyWithoutUserNestedInput = {
    create?: XOR<AuditCreateWithoutUserInput, AuditUncheckedCreateWithoutUserInput> | AuditCreateWithoutUserInput[] | AuditUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AuditCreateOrConnectWithoutUserInput | AuditCreateOrConnectWithoutUserInput[]
    upsert?: AuditUpsertWithWhereUniqueWithoutUserInput | AuditUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: AuditCreateManyUserInputEnvelope
    set?: AuditWhereUniqueInput | AuditWhereUniqueInput[]
    disconnect?: AuditWhereUniqueInput | AuditWhereUniqueInput[]
    delete?: AuditWhereUniqueInput | AuditWhereUniqueInput[]
    connect?: AuditWhereUniqueInput | AuditWhereUniqueInput[]
    update?: AuditUpdateWithWhereUniqueWithoutUserInput | AuditUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: AuditUpdateManyWithWhereWithoutUserInput | AuditUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: AuditScalarWhereInput | AuditScalarWhereInput[]
  }

  export type WebsiteUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<WebsiteCreateWithoutUserInput, WebsiteUncheckedCreateWithoutUserInput> | WebsiteCreateWithoutUserInput[] | WebsiteUncheckedCreateWithoutUserInput[]
    connectOrCreate?: WebsiteCreateOrConnectWithoutUserInput | WebsiteCreateOrConnectWithoutUserInput[]
    upsert?: WebsiteUpsertWithWhereUniqueWithoutUserInput | WebsiteUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: WebsiteCreateManyUserInputEnvelope
    set?: WebsiteWhereUniqueInput | WebsiteWhereUniqueInput[]
    disconnect?: WebsiteWhereUniqueInput | WebsiteWhereUniqueInput[]
    delete?: WebsiteWhereUniqueInput | WebsiteWhereUniqueInput[]
    connect?: WebsiteWhereUniqueInput | WebsiteWhereUniqueInput[]
    update?: WebsiteUpdateWithWhereUniqueWithoutUserInput | WebsiteUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: WebsiteUpdateManyWithWhereWithoutUserInput | WebsiteUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: WebsiteScalarWhereInput | WebsiteScalarWhereInput[]
  }

  export type AuditUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<AuditCreateWithoutUserInput, AuditUncheckedCreateWithoutUserInput> | AuditCreateWithoutUserInput[] | AuditUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AuditCreateOrConnectWithoutUserInput | AuditCreateOrConnectWithoutUserInput[]
    upsert?: AuditUpsertWithWhereUniqueWithoutUserInput | AuditUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: AuditCreateManyUserInputEnvelope
    set?: AuditWhereUniqueInput | AuditWhereUniqueInput[]
    disconnect?: AuditWhereUniqueInput | AuditWhereUniqueInput[]
    delete?: AuditWhereUniqueInput | AuditWhereUniqueInput[]
    connect?: AuditWhereUniqueInput | AuditWhereUniqueInput[]
    update?: AuditUpdateWithWhereUniqueWithoutUserInput | AuditUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: AuditUpdateManyWithWhereWithoutUserInput | AuditUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: AuditScalarWhereInput | AuditScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutWebsitesInput = {
    create?: XOR<UserCreateWithoutWebsitesInput, UserUncheckedCreateWithoutWebsitesInput>
    connectOrCreate?: UserCreateOrConnectWithoutWebsitesInput
    connect?: UserWhereUniqueInput
  }

  export type AuditCreateNestedManyWithoutWebsiteInput = {
    create?: XOR<AuditCreateWithoutWebsiteInput, AuditUncheckedCreateWithoutWebsiteInput> | AuditCreateWithoutWebsiteInput[] | AuditUncheckedCreateWithoutWebsiteInput[]
    connectOrCreate?: AuditCreateOrConnectWithoutWebsiteInput | AuditCreateOrConnectWithoutWebsiteInput[]
    createMany?: AuditCreateManyWebsiteInputEnvelope
    connect?: AuditWhereUniqueInput | AuditWhereUniqueInput[]
  }

  export type AuditHistoryCreateNestedManyWithoutWebsiteInput = {
    create?: XOR<AuditHistoryCreateWithoutWebsiteInput, AuditHistoryUncheckedCreateWithoutWebsiteInput> | AuditHistoryCreateWithoutWebsiteInput[] | AuditHistoryUncheckedCreateWithoutWebsiteInput[]
    connectOrCreate?: AuditHistoryCreateOrConnectWithoutWebsiteInput | AuditHistoryCreateOrConnectWithoutWebsiteInput[]
    createMany?: AuditHistoryCreateManyWebsiteInputEnvelope
    connect?: AuditHistoryWhereUniqueInput | AuditHistoryWhereUniqueInput[]
  }

  export type AuditUncheckedCreateNestedManyWithoutWebsiteInput = {
    create?: XOR<AuditCreateWithoutWebsiteInput, AuditUncheckedCreateWithoutWebsiteInput> | AuditCreateWithoutWebsiteInput[] | AuditUncheckedCreateWithoutWebsiteInput[]
    connectOrCreate?: AuditCreateOrConnectWithoutWebsiteInput | AuditCreateOrConnectWithoutWebsiteInput[]
    createMany?: AuditCreateManyWebsiteInputEnvelope
    connect?: AuditWhereUniqueInput | AuditWhereUniqueInput[]
  }

  export type AuditHistoryUncheckedCreateNestedManyWithoutWebsiteInput = {
    create?: XOR<AuditHistoryCreateWithoutWebsiteInput, AuditHistoryUncheckedCreateWithoutWebsiteInput> | AuditHistoryCreateWithoutWebsiteInput[] | AuditHistoryUncheckedCreateWithoutWebsiteInput[]
    connectOrCreate?: AuditHistoryCreateOrConnectWithoutWebsiteInput | AuditHistoryCreateOrConnectWithoutWebsiteInput[]
    createMany?: AuditHistoryCreateManyWebsiteInputEnvelope
    connect?: AuditHistoryWhereUniqueInput | AuditHistoryWhereUniqueInput[]
  }

  export type UserUpdateOneRequiredWithoutWebsitesNestedInput = {
    create?: XOR<UserCreateWithoutWebsitesInput, UserUncheckedCreateWithoutWebsitesInput>
    connectOrCreate?: UserCreateOrConnectWithoutWebsitesInput
    upsert?: UserUpsertWithoutWebsitesInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutWebsitesInput, UserUpdateWithoutWebsitesInput>, UserUncheckedUpdateWithoutWebsitesInput>
  }

  export type AuditUpdateManyWithoutWebsiteNestedInput = {
    create?: XOR<AuditCreateWithoutWebsiteInput, AuditUncheckedCreateWithoutWebsiteInput> | AuditCreateWithoutWebsiteInput[] | AuditUncheckedCreateWithoutWebsiteInput[]
    connectOrCreate?: AuditCreateOrConnectWithoutWebsiteInput | AuditCreateOrConnectWithoutWebsiteInput[]
    upsert?: AuditUpsertWithWhereUniqueWithoutWebsiteInput | AuditUpsertWithWhereUniqueWithoutWebsiteInput[]
    createMany?: AuditCreateManyWebsiteInputEnvelope
    set?: AuditWhereUniqueInput | AuditWhereUniqueInput[]
    disconnect?: AuditWhereUniqueInput | AuditWhereUniqueInput[]
    delete?: AuditWhereUniqueInput | AuditWhereUniqueInput[]
    connect?: AuditWhereUniqueInput | AuditWhereUniqueInput[]
    update?: AuditUpdateWithWhereUniqueWithoutWebsiteInput | AuditUpdateWithWhereUniqueWithoutWebsiteInput[]
    updateMany?: AuditUpdateManyWithWhereWithoutWebsiteInput | AuditUpdateManyWithWhereWithoutWebsiteInput[]
    deleteMany?: AuditScalarWhereInput | AuditScalarWhereInput[]
  }

  export type AuditHistoryUpdateManyWithoutWebsiteNestedInput = {
    create?: XOR<AuditHistoryCreateWithoutWebsiteInput, AuditHistoryUncheckedCreateWithoutWebsiteInput> | AuditHistoryCreateWithoutWebsiteInput[] | AuditHistoryUncheckedCreateWithoutWebsiteInput[]
    connectOrCreate?: AuditHistoryCreateOrConnectWithoutWebsiteInput | AuditHistoryCreateOrConnectWithoutWebsiteInput[]
    upsert?: AuditHistoryUpsertWithWhereUniqueWithoutWebsiteInput | AuditHistoryUpsertWithWhereUniqueWithoutWebsiteInput[]
    createMany?: AuditHistoryCreateManyWebsiteInputEnvelope
    set?: AuditHistoryWhereUniqueInput | AuditHistoryWhereUniqueInput[]
    disconnect?: AuditHistoryWhereUniqueInput | AuditHistoryWhereUniqueInput[]
    delete?: AuditHistoryWhereUniqueInput | AuditHistoryWhereUniqueInput[]
    connect?: AuditHistoryWhereUniqueInput | AuditHistoryWhereUniqueInput[]
    update?: AuditHistoryUpdateWithWhereUniqueWithoutWebsiteInput | AuditHistoryUpdateWithWhereUniqueWithoutWebsiteInput[]
    updateMany?: AuditHistoryUpdateManyWithWhereWithoutWebsiteInput | AuditHistoryUpdateManyWithWhereWithoutWebsiteInput[]
    deleteMany?: AuditHistoryScalarWhereInput | AuditHistoryScalarWhereInput[]
  }

  export type AuditUncheckedUpdateManyWithoutWebsiteNestedInput = {
    create?: XOR<AuditCreateWithoutWebsiteInput, AuditUncheckedCreateWithoutWebsiteInput> | AuditCreateWithoutWebsiteInput[] | AuditUncheckedCreateWithoutWebsiteInput[]
    connectOrCreate?: AuditCreateOrConnectWithoutWebsiteInput | AuditCreateOrConnectWithoutWebsiteInput[]
    upsert?: AuditUpsertWithWhereUniqueWithoutWebsiteInput | AuditUpsertWithWhereUniqueWithoutWebsiteInput[]
    createMany?: AuditCreateManyWebsiteInputEnvelope
    set?: AuditWhereUniqueInput | AuditWhereUniqueInput[]
    disconnect?: AuditWhereUniqueInput | AuditWhereUniqueInput[]
    delete?: AuditWhereUniqueInput | AuditWhereUniqueInput[]
    connect?: AuditWhereUniqueInput | AuditWhereUniqueInput[]
    update?: AuditUpdateWithWhereUniqueWithoutWebsiteInput | AuditUpdateWithWhereUniqueWithoutWebsiteInput[]
    updateMany?: AuditUpdateManyWithWhereWithoutWebsiteInput | AuditUpdateManyWithWhereWithoutWebsiteInput[]
    deleteMany?: AuditScalarWhereInput | AuditScalarWhereInput[]
  }

  export type AuditHistoryUncheckedUpdateManyWithoutWebsiteNestedInput = {
    create?: XOR<AuditHistoryCreateWithoutWebsiteInput, AuditHistoryUncheckedCreateWithoutWebsiteInput> | AuditHistoryCreateWithoutWebsiteInput[] | AuditHistoryUncheckedCreateWithoutWebsiteInput[]
    connectOrCreate?: AuditHistoryCreateOrConnectWithoutWebsiteInput | AuditHistoryCreateOrConnectWithoutWebsiteInput[]
    upsert?: AuditHistoryUpsertWithWhereUniqueWithoutWebsiteInput | AuditHistoryUpsertWithWhereUniqueWithoutWebsiteInput[]
    createMany?: AuditHistoryCreateManyWebsiteInputEnvelope
    set?: AuditHistoryWhereUniqueInput | AuditHistoryWhereUniqueInput[]
    disconnect?: AuditHistoryWhereUniqueInput | AuditHistoryWhereUniqueInput[]
    delete?: AuditHistoryWhereUniqueInput | AuditHistoryWhereUniqueInput[]
    connect?: AuditHistoryWhereUniqueInput | AuditHistoryWhereUniqueInput[]
    update?: AuditHistoryUpdateWithWhereUniqueWithoutWebsiteInput | AuditHistoryUpdateWithWhereUniqueWithoutWebsiteInput[]
    updateMany?: AuditHistoryUpdateManyWithWhereWithoutWebsiteInput | AuditHistoryUpdateManyWithWhereWithoutWebsiteInput[]
    deleteMany?: AuditHistoryScalarWhereInput | AuditHistoryScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutAuditsInput = {
    create?: XOR<UserCreateWithoutAuditsInput, UserUncheckedCreateWithoutAuditsInput>
    connectOrCreate?: UserCreateOrConnectWithoutAuditsInput
    connect?: UserWhereUniqueInput
  }

  export type WebsiteCreateNestedOneWithoutAuditsInput = {
    create?: XOR<WebsiteCreateWithoutAuditsInput, WebsiteUncheckedCreateWithoutAuditsInput>
    connectOrCreate?: WebsiteCreateOrConnectWithoutAuditsInput
    connect?: WebsiteWhereUniqueInput
  }

  export type CrawledPageCreateNestedManyWithoutAuditInput = {
    create?: XOR<CrawledPageCreateWithoutAuditInput, CrawledPageUncheckedCreateWithoutAuditInput> | CrawledPageCreateWithoutAuditInput[] | CrawledPageUncheckedCreateWithoutAuditInput[]
    connectOrCreate?: CrawledPageCreateOrConnectWithoutAuditInput | CrawledPageCreateOrConnectWithoutAuditInput[]
    createMany?: CrawledPageCreateManyAuditInputEnvelope
    connect?: CrawledPageWhereUniqueInput | CrawledPageWhereUniqueInput[]
  }

  export type SEOIssueCreateNestedManyWithoutAuditInput = {
    create?: XOR<SEOIssueCreateWithoutAuditInput, SEOIssueUncheckedCreateWithoutAuditInput> | SEOIssueCreateWithoutAuditInput[] | SEOIssueUncheckedCreateWithoutAuditInput[]
    connectOrCreate?: SEOIssueCreateOrConnectWithoutAuditInput | SEOIssueCreateOrConnectWithoutAuditInput[]
    createMany?: SEOIssueCreateManyAuditInputEnvelope
    connect?: SEOIssueWhereUniqueInput | SEOIssueWhereUniqueInput[]
  }

  export type BrokenLinkCreateNestedManyWithoutAuditInput = {
    create?: XOR<BrokenLinkCreateWithoutAuditInput, BrokenLinkUncheckedCreateWithoutAuditInput> | BrokenLinkCreateWithoutAuditInput[] | BrokenLinkUncheckedCreateWithoutAuditInput[]
    connectOrCreate?: BrokenLinkCreateOrConnectWithoutAuditInput | BrokenLinkCreateOrConnectWithoutAuditInput[]
    createMany?: BrokenLinkCreateManyAuditInputEnvelope
    connect?: BrokenLinkWhereUniqueInput | BrokenLinkWhereUniqueInput[]
  }

  export type PerformanceResultCreateNestedManyWithoutAuditInput = {
    create?: XOR<PerformanceResultCreateWithoutAuditInput, PerformanceResultUncheckedCreateWithoutAuditInput> | PerformanceResultCreateWithoutAuditInput[] | PerformanceResultUncheckedCreateWithoutAuditInput[]
    connectOrCreate?: PerformanceResultCreateOrConnectWithoutAuditInput | PerformanceResultCreateOrConnectWithoutAuditInput[]
    createMany?: PerformanceResultCreateManyAuditInputEnvelope
    connect?: PerformanceResultWhereUniqueInput | PerformanceResultWhereUniqueInput[]
  }

  export type TechnicalSEOResultCreateNestedManyWithoutAuditInput = {
    create?: XOR<TechnicalSEOResultCreateWithoutAuditInput, TechnicalSEOResultUncheckedCreateWithoutAuditInput> | TechnicalSEOResultCreateWithoutAuditInput[] | TechnicalSEOResultUncheckedCreateWithoutAuditInput[]
    connectOrCreate?: TechnicalSEOResultCreateOrConnectWithoutAuditInput | TechnicalSEOResultCreateOrConnectWithoutAuditInput[]
    createMany?: TechnicalSEOResultCreateManyAuditInputEnvelope
    connect?: TechnicalSEOResultWhereUniqueInput | TechnicalSEOResultWhereUniqueInput[]
  }

  export type AccessibilityIssueCreateNestedManyWithoutAuditInput = {
    create?: XOR<AccessibilityIssueCreateWithoutAuditInput, AccessibilityIssueUncheckedCreateWithoutAuditInput> | AccessibilityIssueCreateWithoutAuditInput[] | AccessibilityIssueUncheckedCreateWithoutAuditInput[]
    connectOrCreate?: AccessibilityIssueCreateOrConnectWithoutAuditInput | AccessibilityIssueCreateOrConnectWithoutAuditInput[]
    createMany?: AccessibilityIssueCreateManyAuditInputEnvelope
    connect?: AccessibilityIssueWhereUniqueInput | AccessibilityIssueWhereUniqueInput[]
  }

  export type AuditHistoryCreateNestedOneWithoutAuditInput = {
    create?: XOR<AuditHistoryCreateWithoutAuditInput, AuditHistoryUncheckedCreateWithoutAuditInput>
    connectOrCreate?: AuditHistoryCreateOrConnectWithoutAuditInput
    connect?: AuditHistoryWhereUniqueInput
  }

  export type ReportCreateNestedOneWithoutAuditInput = {
    create?: XOR<ReportCreateWithoutAuditInput, ReportUncheckedCreateWithoutAuditInput>
    connectOrCreate?: ReportCreateOrConnectWithoutAuditInput
    connect?: ReportWhereUniqueInput
  }

  export type CrawledPageUncheckedCreateNestedManyWithoutAuditInput = {
    create?: XOR<CrawledPageCreateWithoutAuditInput, CrawledPageUncheckedCreateWithoutAuditInput> | CrawledPageCreateWithoutAuditInput[] | CrawledPageUncheckedCreateWithoutAuditInput[]
    connectOrCreate?: CrawledPageCreateOrConnectWithoutAuditInput | CrawledPageCreateOrConnectWithoutAuditInput[]
    createMany?: CrawledPageCreateManyAuditInputEnvelope
    connect?: CrawledPageWhereUniqueInput | CrawledPageWhereUniqueInput[]
  }

  export type SEOIssueUncheckedCreateNestedManyWithoutAuditInput = {
    create?: XOR<SEOIssueCreateWithoutAuditInput, SEOIssueUncheckedCreateWithoutAuditInput> | SEOIssueCreateWithoutAuditInput[] | SEOIssueUncheckedCreateWithoutAuditInput[]
    connectOrCreate?: SEOIssueCreateOrConnectWithoutAuditInput | SEOIssueCreateOrConnectWithoutAuditInput[]
    createMany?: SEOIssueCreateManyAuditInputEnvelope
    connect?: SEOIssueWhereUniqueInput | SEOIssueWhereUniqueInput[]
  }

  export type BrokenLinkUncheckedCreateNestedManyWithoutAuditInput = {
    create?: XOR<BrokenLinkCreateWithoutAuditInput, BrokenLinkUncheckedCreateWithoutAuditInput> | BrokenLinkCreateWithoutAuditInput[] | BrokenLinkUncheckedCreateWithoutAuditInput[]
    connectOrCreate?: BrokenLinkCreateOrConnectWithoutAuditInput | BrokenLinkCreateOrConnectWithoutAuditInput[]
    createMany?: BrokenLinkCreateManyAuditInputEnvelope
    connect?: BrokenLinkWhereUniqueInput | BrokenLinkWhereUniqueInput[]
  }

  export type PerformanceResultUncheckedCreateNestedManyWithoutAuditInput = {
    create?: XOR<PerformanceResultCreateWithoutAuditInput, PerformanceResultUncheckedCreateWithoutAuditInput> | PerformanceResultCreateWithoutAuditInput[] | PerformanceResultUncheckedCreateWithoutAuditInput[]
    connectOrCreate?: PerformanceResultCreateOrConnectWithoutAuditInput | PerformanceResultCreateOrConnectWithoutAuditInput[]
    createMany?: PerformanceResultCreateManyAuditInputEnvelope
    connect?: PerformanceResultWhereUniqueInput | PerformanceResultWhereUniqueInput[]
  }

  export type TechnicalSEOResultUncheckedCreateNestedManyWithoutAuditInput = {
    create?: XOR<TechnicalSEOResultCreateWithoutAuditInput, TechnicalSEOResultUncheckedCreateWithoutAuditInput> | TechnicalSEOResultCreateWithoutAuditInput[] | TechnicalSEOResultUncheckedCreateWithoutAuditInput[]
    connectOrCreate?: TechnicalSEOResultCreateOrConnectWithoutAuditInput | TechnicalSEOResultCreateOrConnectWithoutAuditInput[]
    createMany?: TechnicalSEOResultCreateManyAuditInputEnvelope
    connect?: TechnicalSEOResultWhereUniqueInput | TechnicalSEOResultWhereUniqueInput[]
  }

  export type AccessibilityIssueUncheckedCreateNestedManyWithoutAuditInput = {
    create?: XOR<AccessibilityIssueCreateWithoutAuditInput, AccessibilityIssueUncheckedCreateWithoutAuditInput> | AccessibilityIssueCreateWithoutAuditInput[] | AccessibilityIssueUncheckedCreateWithoutAuditInput[]
    connectOrCreate?: AccessibilityIssueCreateOrConnectWithoutAuditInput | AccessibilityIssueCreateOrConnectWithoutAuditInput[]
    createMany?: AccessibilityIssueCreateManyAuditInputEnvelope
    connect?: AccessibilityIssueWhereUniqueInput | AccessibilityIssueWhereUniqueInput[]
  }

  export type AuditHistoryUncheckedCreateNestedOneWithoutAuditInput = {
    create?: XOR<AuditHistoryCreateWithoutAuditInput, AuditHistoryUncheckedCreateWithoutAuditInput>
    connectOrCreate?: AuditHistoryCreateOrConnectWithoutAuditInput
    connect?: AuditHistoryWhereUniqueInput
  }

  export type ReportUncheckedCreateNestedOneWithoutAuditInput = {
    create?: XOR<ReportCreateWithoutAuditInput, ReportUncheckedCreateWithoutAuditInput>
    connectOrCreate?: ReportCreateOrConnectWithoutAuditInput
    connect?: ReportWhereUniqueInput
  }

  export type EnumAuditStatusFieldUpdateOperationsInput = {
    set?: $Enums.AuditStatus
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableFloatFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type UserUpdateOneRequiredWithoutAuditsNestedInput = {
    create?: XOR<UserCreateWithoutAuditsInput, UserUncheckedCreateWithoutAuditsInput>
    connectOrCreate?: UserCreateOrConnectWithoutAuditsInput
    upsert?: UserUpsertWithoutAuditsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutAuditsInput, UserUpdateWithoutAuditsInput>, UserUncheckedUpdateWithoutAuditsInput>
  }

  export type WebsiteUpdateOneRequiredWithoutAuditsNestedInput = {
    create?: XOR<WebsiteCreateWithoutAuditsInput, WebsiteUncheckedCreateWithoutAuditsInput>
    connectOrCreate?: WebsiteCreateOrConnectWithoutAuditsInput
    upsert?: WebsiteUpsertWithoutAuditsInput
    connect?: WebsiteWhereUniqueInput
    update?: XOR<XOR<WebsiteUpdateToOneWithWhereWithoutAuditsInput, WebsiteUpdateWithoutAuditsInput>, WebsiteUncheckedUpdateWithoutAuditsInput>
  }

  export type CrawledPageUpdateManyWithoutAuditNestedInput = {
    create?: XOR<CrawledPageCreateWithoutAuditInput, CrawledPageUncheckedCreateWithoutAuditInput> | CrawledPageCreateWithoutAuditInput[] | CrawledPageUncheckedCreateWithoutAuditInput[]
    connectOrCreate?: CrawledPageCreateOrConnectWithoutAuditInput | CrawledPageCreateOrConnectWithoutAuditInput[]
    upsert?: CrawledPageUpsertWithWhereUniqueWithoutAuditInput | CrawledPageUpsertWithWhereUniqueWithoutAuditInput[]
    createMany?: CrawledPageCreateManyAuditInputEnvelope
    set?: CrawledPageWhereUniqueInput | CrawledPageWhereUniqueInput[]
    disconnect?: CrawledPageWhereUniqueInput | CrawledPageWhereUniqueInput[]
    delete?: CrawledPageWhereUniqueInput | CrawledPageWhereUniqueInput[]
    connect?: CrawledPageWhereUniqueInput | CrawledPageWhereUniqueInput[]
    update?: CrawledPageUpdateWithWhereUniqueWithoutAuditInput | CrawledPageUpdateWithWhereUniqueWithoutAuditInput[]
    updateMany?: CrawledPageUpdateManyWithWhereWithoutAuditInput | CrawledPageUpdateManyWithWhereWithoutAuditInput[]
    deleteMany?: CrawledPageScalarWhereInput | CrawledPageScalarWhereInput[]
  }

  export type SEOIssueUpdateManyWithoutAuditNestedInput = {
    create?: XOR<SEOIssueCreateWithoutAuditInput, SEOIssueUncheckedCreateWithoutAuditInput> | SEOIssueCreateWithoutAuditInput[] | SEOIssueUncheckedCreateWithoutAuditInput[]
    connectOrCreate?: SEOIssueCreateOrConnectWithoutAuditInput | SEOIssueCreateOrConnectWithoutAuditInput[]
    upsert?: SEOIssueUpsertWithWhereUniqueWithoutAuditInput | SEOIssueUpsertWithWhereUniqueWithoutAuditInput[]
    createMany?: SEOIssueCreateManyAuditInputEnvelope
    set?: SEOIssueWhereUniqueInput | SEOIssueWhereUniqueInput[]
    disconnect?: SEOIssueWhereUniqueInput | SEOIssueWhereUniqueInput[]
    delete?: SEOIssueWhereUniqueInput | SEOIssueWhereUniqueInput[]
    connect?: SEOIssueWhereUniqueInput | SEOIssueWhereUniqueInput[]
    update?: SEOIssueUpdateWithWhereUniqueWithoutAuditInput | SEOIssueUpdateWithWhereUniqueWithoutAuditInput[]
    updateMany?: SEOIssueUpdateManyWithWhereWithoutAuditInput | SEOIssueUpdateManyWithWhereWithoutAuditInput[]
    deleteMany?: SEOIssueScalarWhereInput | SEOIssueScalarWhereInput[]
  }

  export type BrokenLinkUpdateManyWithoutAuditNestedInput = {
    create?: XOR<BrokenLinkCreateWithoutAuditInput, BrokenLinkUncheckedCreateWithoutAuditInput> | BrokenLinkCreateWithoutAuditInput[] | BrokenLinkUncheckedCreateWithoutAuditInput[]
    connectOrCreate?: BrokenLinkCreateOrConnectWithoutAuditInput | BrokenLinkCreateOrConnectWithoutAuditInput[]
    upsert?: BrokenLinkUpsertWithWhereUniqueWithoutAuditInput | BrokenLinkUpsertWithWhereUniqueWithoutAuditInput[]
    createMany?: BrokenLinkCreateManyAuditInputEnvelope
    set?: BrokenLinkWhereUniqueInput | BrokenLinkWhereUniqueInput[]
    disconnect?: BrokenLinkWhereUniqueInput | BrokenLinkWhereUniqueInput[]
    delete?: BrokenLinkWhereUniqueInput | BrokenLinkWhereUniqueInput[]
    connect?: BrokenLinkWhereUniqueInput | BrokenLinkWhereUniqueInput[]
    update?: BrokenLinkUpdateWithWhereUniqueWithoutAuditInput | BrokenLinkUpdateWithWhereUniqueWithoutAuditInput[]
    updateMany?: BrokenLinkUpdateManyWithWhereWithoutAuditInput | BrokenLinkUpdateManyWithWhereWithoutAuditInput[]
    deleteMany?: BrokenLinkScalarWhereInput | BrokenLinkScalarWhereInput[]
  }

  export type PerformanceResultUpdateManyWithoutAuditNestedInput = {
    create?: XOR<PerformanceResultCreateWithoutAuditInput, PerformanceResultUncheckedCreateWithoutAuditInput> | PerformanceResultCreateWithoutAuditInput[] | PerformanceResultUncheckedCreateWithoutAuditInput[]
    connectOrCreate?: PerformanceResultCreateOrConnectWithoutAuditInput | PerformanceResultCreateOrConnectWithoutAuditInput[]
    upsert?: PerformanceResultUpsertWithWhereUniqueWithoutAuditInput | PerformanceResultUpsertWithWhereUniqueWithoutAuditInput[]
    createMany?: PerformanceResultCreateManyAuditInputEnvelope
    set?: PerformanceResultWhereUniqueInput | PerformanceResultWhereUniqueInput[]
    disconnect?: PerformanceResultWhereUniqueInput | PerformanceResultWhereUniqueInput[]
    delete?: PerformanceResultWhereUniqueInput | PerformanceResultWhereUniqueInput[]
    connect?: PerformanceResultWhereUniqueInput | PerformanceResultWhereUniqueInput[]
    update?: PerformanceResultUpdateWithWhereUniqueWithoutAuditInput | PerformanceResultUpdateWithWhereUniqueWithoutAuditInput[]
    updateMany?: PerformanceResultUpdateManyWithWhereWithoutAuditInput | PerformanceResultUpdateManyWithWhereWithoutAuditInput[]
    deleteMany?: PerformanceResultScalarWhereInput | PerformanceResultScalarWhereInput[]
  }

  export type TechnicalSEOResultUpdateManyWithoutAuditNestedInput = {
    create?: XOR<TechnicalSEOResultCreateWithoutAuditInput, TechnicalSEOResultUncheckedCreateWithoutAuditInput> | TechnicalSEOResultCreateWithoutAuditInput[] | TechnicalSEOResultUncheckedCreateWithoutAuditInput[]
    connectOrCreate?: TechnicalSEOResultCreateOrConnectWithoutAuditInput | TechnicalSEOResultCreateOrConnectWithoutAuditInput[]
    upsert?: TechnicalSEOResultUpsertWithWhereUniqueWithoutAuditInput | TechnicalSEOResultUpsertWithWhereUniqueWithoutAuditInput[]
    createMany?: TechnicalSEOResultCreateManyAuditInputEnvelope
    set?: TechnicalSEOResultWhereUniqueInput | TechnicalSEOResultWhereUniqueInput[]
    disconnect?: TechnicalSEOResultWhereUniqueInput | TechnicalSEOResultWhereUniqueInput[]
    delete?: TechnicalSEOResultWhereUniqueInput | TechnicalSEOResultWhereUniqueInput[]
    connect?: TechnicalSEOResultWhereUniqueInput | TechnicalSEOResultWhereUniqueInput[]
    update?: TechnicalSEOResultUpdateWithWhereUniqueWithoutAuditInput | TechnicalSEOResultUpdateWithWhereUniqueWithoutAuditInput[]
    updateMany?: TechnicalSEOResultUpdateManyWithWhereWithoutAuditInput | TechnicalSEOResultUpdateManyWithWhereWithoutAuditInput[]
    deleteMany?: TechnicalSEOResultScalarWhereInput | TechnicalSEOResultScalarWhereInput[]
  }

  export type AccessibilityIssueUpdateManyWithoutAuditNestedInput = {
    create?: XOR<AccessibilityIssueCreateWithoutAuditInput, AccessibilityIssueUncheckedCreateWithoutAuditInput> | AccessibilityIssueCreateWithoutAuditInput[] | AccessibilityIssueUncheckedCreateWithoutAuditInput[]
    connectOrCreate?: AccessibilityIssueCreateOrConnectWithoutAuditInput | AccessibilityIssueCreateOrConnectWithoutAuditInput[]
    upsert?: AccessibilityIssueUpsertWithWhereUniqueWithoutAuditInput | AccessibilityIssueUpsertWithWhereUniqueWithoutAuditInput[]
    createMany?: AccessibilityIssueCreateManyAuditInputEnvelope
    set?: AccessibilityIssueWhereUniqueInput | AccessibilityIssueWhereUniqueInput[]
    disconnect?: AccessibilityIssueWhereUniqueInput | AccessibilityIssueWhereUniqueInput[]
    delete?: AccessibilityIssueWhereUniqueInput | AccessibilityIssueWhereUniqueInput[]
    connect?: AccessibilityIssueWhereUniqueInput | AccessibilityIssueWhereUniqueInput[]
    update?: AccessibilityIssueUpdateWithWhereUniqueWithoutAuditInput | AccessibilityIssueUpdateWithWhereUniqueWithoutAuditInput[]
    updateMany?: AccessibilityIssueUpdateManyWithWhereWithoutAuditInput | AccessibilityIssueUpdateManyWithWhereWithoutAuditInput[]
    deleteMany?: AccessibilityIssueScalarWhereInput | AccessibilityIssueScalarWhereInput[]
  }

  export type AuditHistoryUpdateOneWithoutAuditNestedInput = {
    create?: XOR<AuditHistoryCreateWithoutAuditInput, AuditHistoryUncheckedCreateWithoutAuditInput>
    connectOrCreate?: AuditHistoryCreateOrConnectWithoutAuditInput
    upsert?: AuditHistoryUpsertWithoutAuditInput
    disconnect?: AuditHistoryWhereInput | boolean
    delete?: AuditHistoryWhereInput | boolean
    connect?: AuditHistoryWhereUniqueInput
    update?: XOR<XOR<AuditHistoryUpdateToOneWithWhereWithoutAuditInput, AuditHistoryUpdateWithoutAuditInput>, AuditHistoryUncheckedUpdateWithoutAuditInput>
  }

  export type ReportUpdateOneWithoutAuditNestedInput = {
    create?: XOR<ReportCreateWithoutAuditInput, ReportUncheckedCreateWithoutAuditInput>
    connectOrCreate?: ReportCreateOrConnectWithoutAuditInput
    upsert?: ReportUpsertWithoutAuditInput
    disconnect?: ReportWhereInput | boolean
    delete?: ReportWhereInput | boolean
    connect?: ReportWhereUniqueInput
    update?: XOR<XOR<ReportUpdateToOneWithWhereWithoutAuditInput, ReportUpdateWithoutAuditInput>, ReportUncheckedUpdateWithoutAuditInput>
  }

  export type CrawledPageUncheckedUpdateManyWithoutAuditNestedInput = {
    create?: XOR<CrawledPageCreateWithoutAuditInput, CrawledPageUncheckedCreateWithoutAuditInput> | CrawledPageCreateWithoutAuditInput[] | CrawledPageUncheckedCreateWithoutAuditInput[]
    connectOrCreate?: CrawledPageCreateOrConnectWithoutAuditInput | CrawledPageCreateOrConnectWithoutAuditInput[]
    upsert?: CrawledPageUpsertWithWhereUniqueWithoutAuditInput | CrawledPageUpsertWithWhereUniqueWithoutAuditInput[]
    createMany?: CrawledPageCreateManyAuditInputEnvelope
    set?: CrawledPageWhereUniqueInput | CrawledPageWhereUniqueInput[]
    disconnect?: CrawledPageWhereUniqueInput | CrawledPageWhereUniqueInput[]
    delete?: CrawledPageWhereUniqueInput | CrawledPageWhereUniqueInput[]
    connect?: CrawledPageWhereUniqueInput | CrawledPageWhereUniqueInput[]
    update?: CrawledPageUpdateWithWhereUniqueWithoutAuditInput | CrawledPageUpdateWithWhereUniqueWithoutAuditInput[]
    updateMany?: CrawledPageUpdateManyWithWhereWithoutAuditInput | CrawledPageUpdateManyWithWhereWithoutAuditInput[]
    deleteMany?: CrawledPageScalarWhereInput | CrawledPageScalarWhereInput[]
  }

  export type SEOIssueUncheckedUpdateManyWithoutAuditNestedInput = {
    create?: XOR<SEOIssueCreateWithoutAuditInput, SEOIssueUncheckedCreateWithoutAuditInput> | SEOIssueCreateWithoutAuditInput[] | SEOIssueUncheckedCreateWithoutAuditInput[]
    connectOrCreate?: SEOIssueCreateOrConnectWithoutAuditInput | SEOIssueCreateOrConnectWithoutAuditInput[]
    upsert?: SEOIssueUpsertWithWhereUniqueWithoutAuditInput | SEOIssueUpsertWithWhereUniqueWithoutAuditInput[]
    createMany?: SEOIssueCreateManyAuditInputEnvelope
    set?: SEOIssueWhereUniqueInput | SEOIssueWhereUniqueInput[]
    disconnect?: SEOIssueWhereUniqueInput | SEOIssueWhereUniqueInput[]
    delete?: SEOIssueWhereUniqueInput | SEOIssueWhereUniqueInput[]
    connect?: SEOIssueWhereUniqueInput | SEOIssueWhereUniqueInput[]
    update?: SEOIssueUpdateWithWhereUniqueWithoutAuditInput | SEOIssueUpdateWithWhereUniqueWithoutAuditInput[]
    updateMany?: SEOIssueUpdateManyWithWhereWithoutAuditInput | SEOIssueUpdateManyWithWhereWithoutAuditInput[]
    deleteMany?: SEOIssueScalarWhereInput | SEOIssueScalarWhereInput[]
  }

  export type BrokenLinkUncheckedUpdateManyWithoutAuditNestedInput = {
    create?: XOR<BrokenLinkCreateWithoutAuditInput, BrokenLinkUncheckedCreateWithoutAuditInput> | BrokenLinkCreateWithoutAuditInput[] | BrokenLinkUncheckedCreateWithoutAuditInput[]
    connectOrCreate?: BrokenLinkCreateOrConnectWithoutAuditInput | BrokenLinkCreateOrConnectWithoutAuditInput[]
    upsert?: BrokenLinkUpsertWithWhereUniqueWithoutAuditInput | BrokenLinkUpsertWithWhereUniqueWithoutAuditInput[]
    createMany?: BrokenLinkCreateManyAuditInputEnvelope
    set?: BrokenLinkWhereUniqueInput | BrokenLinkWhereUniqueInput[]
    disconnect?: BrokenLinkWhereUniqueInput | BrokenLinkWhereUniqueInput[]
    delete?: BrokenLinkWhereUniqueInput | BrokenLinkWhereUniqueInput[]
    connect?: BrokenLinkWhereUniqueInput | BrokenLinkWhereUniqueInput[]
    update?: BrokenLinkUpdateWithWhereUniqueWithoutAuditInput | BrokenLinkUpdateWithWhereUniqueWithoutAuditInput[]
    updateMany?: BrokenLinkUpdateManyWithWhereWithoutAuditInput | BrokenLinkUpdateManyWithWhereWithoutAuditInput[]
    deleteMany?: BrokenLinkScalarWhereInput | BrokenLinkScalarWhereInput[]
  }

  export type PerformanceResultUncheckedUpdateManyWithoutAuditNestedInput = {
    create?: XOR<PerformanceResultCreateWithoutAuditInput, PerformanceResultUncheckedCreateWithoutAuditInput> | PerformanceResultCreateWithoutAuditInput[] | PerformanceResultUncheckedCreateWithoutAuditInput[]
    connectOrCreate?: PerformanceResultCreateOrConnectWithoutAuditInput | PerformanceResultCreateOrConnectWithoutAuditInput[]
    upsert?: PerformanceResultUpsertWithWhereUniqueWithoutAuditInput | PerformanceResultUpsertWithWhereUniqueWithoutAuditInput[]
    createMany?: PerformanceResultCreateManyAuditInputEnvelope
    set?: PerformanceResultWhereUniqueInput | PerformanceResultWhereUniqueInput[]
    disconnect?: PerformanceResultWhereUniqueInput | PerformanceResultWhereUniqueInput[]
    delete?: PerformanceResultWhereUniqueInput | PerformanceResultWhereUniqueInput[]
    connect?: PerformanceResultWhereUniqueInput | PerformanceResultWhereUniqueInput[]
    update?: PerformanceResultUpdateWithWhereUniqueWithoutAuditInput | PerformanceResultUpdateWithWhereUniqueWithoutAuditInput[]
    updateMany?: PerformanceResultUpdateManyWithWhereWithoutAuditInput | PerformanceResultUpdateManyWithWhereWithoutAuditInput[]
    deleteMany?: PerformanceResultScalarWhereInput | PerformanceResultScalarWhereInput[]
  }

  export type TechnicalSEOResultUncheckedUpdateManyWithoutAuditNestedInput = {
    create?: XOR<TechnicalSEOResultCreateWithoutAuditInput, TechnicalSEOResultUncheckedCreateWithoutAuditInput> | TechnicalSEOResultCreateWithoutAuditInput[] | TechnicalSEOResultUncheckedCreateWithoutAuditInput[]
    connectOrCreate?: TechnicalSEOResultCreateOrConnectWithoutAuditInput | TechnicalSEOResultCreateOrConnectWithoutAuditInput[]
    upsert?: TechnicalSEOResultUpsertWithWhereUniqueWithoutAuditInput | TechnicalSEOResultUpsertWithWhereUniqueWithoutAuditInput[]
    createMany?: TechnicalSEOResultCreateManyAuditInputEnvelope
    set?: TechnicalSEOResultWhereUniqueInput | TechnicalSEOResultWhereUniqueInput[]
    disconnect?: TechnicalSEOResultWhereUniqueInput | TechnicalSEOResultWhereUniqueInput[]
    delete?: TechnicalSEOResultWhereUniqueInput | TechnicalSEOResultWhereUniqueInput[]
    connect?: TechnicalSEOResultWhereUniqueInput | TechnicalSEOResultWhereUniqueInput[]
    update?: TechnicalSEOResultUpdateWithWhereUniqueWithoutAuditInput | TechnicalSEOResultUpdateWithWhereUniqueWithoutAuditInput[]
    updateMany?: TechnicalSEOResultUpdateManyWithWhereWithoutAuditInput | TechnicalSEOResultUpdateManyWithWhereWithoutAuditInput[]
    deleteMany?: TechnicalSEOResultScalarWhereInput | TechnicalSEOResultScalarWhereInput[]
  }

  export type AccessibilityIssueUncheckedUpdateManyWithoutAuditNestedInput = {
    create?: XOR<AccessibilityIssueCreateWithoutAuditInput, AccessibilityIssueUncheckedCreateWithoutAuditInput> | AccessibilityIssueCreateWithoutAuditInput[] | AccessibilityIssueUncheckedCreateWithoutAuditInput[]
    connectOrCreate?: AccessibilityIssueCreateOrConnectWithoutAuditInput | AccessibilityIssueCreateOrConnectWithoutAuditInput[]
    upsert?: AccessibilityIssueUpsertWithWhereUniqueWithoutAuditInput | AccessibilityIssueUpsertWithWhereUniqueWithoutAuditInput[]
    createMany?: AccessibilityIssueCreateManyAuditInputEnvelope
    set?: AccessibilityIssueWhereUniqueInput | AccessibilityIssueWhereUniqueInput[]
    disconnect?: AccessibilityIssueWhereUniqueInput | AccessibilityIssueWhereUniqueInput[]
    delete?: AccessibilityIssueWhereUniqueInput | AccessibilityIssueWhereUniqueInput[]
    connect?: AccessibilityIssueWhereUniqueInput | AccessibilityIssueWhereUniqueInput[]
    update?: AccessibilityIssueUpdateWithWhereUniqueWithoutAuditInput | AccessibilityIssueUpdateWithWhereUniqueWithoutAuditInput[]
    updateMany?: AccessibilityIssueUpdateManyWithWhereWithoutAuditInput | AccessibilityIssueUpdateManyWithWhereWithoutAuditInput[]
    deleteMany?: AccessibilityIssueScalarWhereInput | AccessibilityIssueScalarWhereInput[]
  }

  export type AuditHistoryUncheckedUpdateOneWithoutAuditNestedInput = {
    create?: XOR<AuditHistoryCreateWithoutAuditInput, AuditHistoryUncheckedCreateWithoutAuditInput>
    connectOrCreate?: AuditHistoryCreateOrConnectWithoutAuditInput
    upsert?: AuditHistoryUpsertWithoutAuditInput
    disconnect?: AuditHistoryWhereInput | boolean
    delete?: AuditHistoryWhereInput | boolean
    connect?: AuditHistoryWhereUniqueInput
    update?: XOR<XOR<AuditHistoryUpdateToOneWithWhereWithoutAuditInput, AuditHistoryUpdateWithoutAuditInput>, AuditHistoryUncheckedUpdateWithoutAuditInput>
  }

  export type ReportUncheckedUpdateOneWithoutAuditNestedInput = {
    create?: XOR<ReportCreateWithoutAuditInput, ReportUncheckedCreateWithoutAuditInput>
    connectOrCreate?: ReportCreateOrConnectWithoutAuditInput
    upsert?: ReportUpsertWithoutAuditInput
    disconnect?: ReportWhereInput | boolean
    delete?: ReportWhereInput | boolean
    connect?: ReportWhereUniqueInput
    update?: XOR<XOR<ReportUpdateToOneWithWhereWithoutAuditInput, ReportUpdateWithoutAuditInput>, ReportUncheckedUpdateWithoutAuditInput>
  }

  export type CrawledPageCreateh1TagsInput = {
    set: string[]
  }

  export type AuditCreateNestedOneWithoutCrawledPagesInput = {
    create?: XOR<AuditCreateWithoutCrawledPagesInput, AuditUncheckedCreateWithoutCrawledPagesInput>
    connectOrCreate?: AuditCreateOrConnectWithoutCrawledPagesInput
    connect?: AuditWhereUniqueInput
  }

  export type SEOIssueCreateNestedManyWithoutCrawledPageInput = {
    create?: XOR<SEOIssueCreateWithoutCrawledPageInput, SEOIssueUncheckedCreateWithoutCrawledPageInput> | SEOIssueCreateWithoutCrawledPageInput[] | SEOIssueUncheckedCreateWithoutCrawledPageInput[]
    connectOrCreate?: SEOIssueCreateOrConnectWithoutCrawledPageInput | SEOIssueCreateOrConnectWithoutCrawledPageInput[]
    createMany?: SEOIssueCreateManyCrawledPageInputEnvelope
    connect?: SEOIssueWhereUniqueInput | SEOIssueWhereUniqueInput[]
  }

  export type SEOIssueUncheckedCreateNestedManyWithoutCrawledPageInput = {
    create?: XOR<SEOIssueCreateWithoutCrawledPageInput, SEOIssueUncheckedCreateWithoutCrawledPageInput> | SEOIssueCreateWithoutCrawledPageInput[] | SEOIssueUncheckedCreateWithoutCrawledPageInput[]
    connectOrCreate?: SEOIssueCreateOrConnectWithoutCrawledPageInput | SEOIssueCreateOrConnectWithoutCrawledPageInput[]
    createMany?: SEOIssueCreateManyCrawledPageInputEnvelope
    connect?: SEOIssueWhereUniqueInput | SEOIssueWhereUniqueInput[]
  }

  export type CrawledPageUpdateh1TagsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type NullableBoolFieldUpdateOperationsInput = {
    set?: boolean | null
  }

  export type AuditUpdateOneRequiredWithoutCrawledPagesNestedInput = {
    create?: XOR<AuditCreateWithoutCrawledPagesInput, AuditUncheckedCreateWithoutCrawledPagesInput>
    connectOrCreate?: AuditCreateOrConnectWithoutCrawledPagesInput
    upsert?: AuditUpsertWithoutCrawledPagesInput
    connect?: AuditWhereUniqueInput
    update?: XOR<XOR<AuditUpdateToOneWithWhereWithoutCrawledPagesInput, AuditUpdateWithoutCrawledPagesInput>, AuditUncheckedUpdateWithoutCrawledPagesInput>
  }

  export type SEOIssueUpdateManyWithoutCrawledPageNestedInput = {
    create?: XOR<SEOIssueCreateWithoutCrawledPageInput, SEOIssueUncheckedCreateWithoutCrawledPageInput> | SEOIssueCreateWithoutCrawledPageInput[] | SEOIssueUncheckedCreateWithoutCrawledPageInput[]
    connectOrCreate?: SEOIssueCreateOrConnectWithoutCrawledPageInput | SEOIssueCreateOrConnectWithoutCrawledPageInput[]
    upsert?: SEOIssueUpsertWithWhereUniqueWithoutCrawledPageInput | SEOIssueUpsertWithWhereUniqueWithoutCrawledPageInput[]
    createMany?: SEOIssueCreateManyCrawledPageInputEnvelope
    set?: SEOIssueWhereUniqueInput | SEOIssueWhereUniqueInput[]
    disconnect?: SEOIssueWhereUniqueInput | SEOIssueWhereUniqueInput[]
    delete?: SEOIssueWhereUniqueInput | SEOIssueWhereUniqueInput[]
    connect?: SEOIssueWhereUniqueInput | SEOIssueWhereUniqueInput[]
    update?: SEOIssueUpdateWithWhereUniqueWithoutCrawledPageInput | SEOIssueUpdateWithWhereUniqueWithoutCrawledPageInput[]
    updateMany?: SEOIssueUpdateManyWithWhereWithoutCrawledPageInput | SEOIssueUpdateManyWithWhereWithoutCrawledPageInput[]
    deleteMany?: SEOIssueScalarWhereInput | SEOIssueScalarWhereInput[]
  }

  export type SEOIssueUncheckedUpdateManyWithoutCrawledPageNestedInput = {
    create?: XOR<SEOIssueCreateWithoutCrawledPageInput, SEOIssueUncheckedCreateWithoutCrawledPageInput> | SEOIssueCreateWithoutCrawledPageInput[] | SEOIssueUncheckedCreateWithoutCrawledPageInput[]
    connectOrCreate?: SEOIssueCreateOrConnectWithoutCrawledPageInput | SEOIssueCreateOrConnectWithoutCrawledPageInput[]
    upsert?: SEOIssueUpsertWithWhereUniqueWithoutCrawledPageInput | SEOIssueUpsertWithWhereUniqueWithoutCrawledPageInput[]
    createMany?: SEOIssueCreateManyCrawledPageInputEnvelope
    set?: SEOIssueWhereUniqueInput | SEOIssueWhereUniqueInput[]
    disconnect?: SEOIssueWhereUniqueInput | SEOIssueWhereUniqueInput[]
    delete?: SEOIssueWhereUniqueInput | SEOIssueWhereUniqueInput[]
    connect?: SEOIssueWhereUniqueInput | SEOIssueWhereUniqueInput[]
    update?: SEOIssueUpdateWithWhereUniqueWithoutCrawledPageInput | SEOIssueUpdateWithWhereUniqueWithoutCrawledPageInput[]
    updateMany?: SEOIssueUpdateManyWithWhereWithoutCrawledPageInput | SEOIssueUpdateManyWithWhereWithoutCrawledPageInput[]
    deleteMany?: SEOIssueScalarWhereInput | SEOIssueScalarWhereInput[]
  }

  export type AuditCreateNestedOneWithoutSeoIssuesInput = {
    create?: XOR<AuditCreateWithoutSeoIssuesInput, AuditUncheckedCreateWithoutSeoIssuesInput>
    connectOrCreate?: AuditCreateOrConnectWithoutSeoIssuesInput
    connect?: AuditWhereUniqueInput
  }

  export type CrawledPageCreateNestedOneWithoutSeoIssuesInput = {
    create?: XOR<CrawledPageCreateWithoutSeoIssuesInput, CrawledPageUncheckedCreateWithoutSeoIssuesInput>
    connectOrCreate?: CrawledPageCreateOrConnectWithoutSeoIssuesInput
    connect?: CrawledPageWhereUniqueInput
  }

  export type EnumIssueSeverityFieldUpdateOperationsInput = {
    set?: $Enums.IssueSeverity
  }

  export type AuditUpdateOneRequiredWithoutSeoIssuesNestedInput = {
    create?: XOR<AuditCreateWithoutSeoIssuesInput, AuditUncheckedCreateWithoutSeoIssuesInput>
    connectOrCreate?: AuditCreateOrConnectWithoutSeoIssuesInput
    upsert?: AuditUpsertWithoutSeoIssuesInput
    connect?: AuditWhereUniqueInput
    update?: XOR<XOR<AuditUpdateToOneWithWhereWithoutSeoIssuesInput, AuditUpdateWithoutSeoIssuesInput>, AuditUncheckedUpdateWithoutSeoIssuesInput>
  }

  export type CrawledPageUpdateOneWithoutSeoIssuesNestedInput = {
    create?: XOR<CrawledPageCreateWithoutSeoIssuesInput, CrawledPageUncheckedCreateWithoutSeoIssuesInput>
    connectOrCreate?: CrawledPageCreateOrConnectWithoutSeoIssuesInput
    upsert?: CrawledPageUpsertWithoutSeoIssuesInput
    disconnect?: CrawledPageWhereInput | boolean
    delete?: CrawledPageWhereInput | boolean
    connect?: CrawledPageWhereUniqueInput
    update?: XOR<XOR<CrawledPageUpdateToOneWithWhereWithoutSeoIssuesInput, CrawledPageUpdateWithoutSeoIssuesInput>, CrawledPageUncheckedUpdateWithoutSeoIssuesInput>
  }

  export type AuditCreateNestedOneWithoutBrokenLinksInput = {
    create?: XOR<AuditCreateWithoutBrokenLinksInput, AuditUncheckedCreateWithoutBrokenLinksInput>
    connectOrCreate?: AuditCreateOrConnectWithoutBrokenLinksInput
    connect?: AuditWhereUniqueInput
  }

  export type EnumLinkTypeFieldUpdateOperationsInput = {
    set?: $Enums.LinkType
  }

  export type AuditUpdateOneRequiredWithoutBrokenLinksNestedInput = {
    create?: XOR<AuditCreateWithoutBrokenLinksInput, AuditUncheckedCreateWithoutBrokenLinksInput>
    connectOrCreate?: AuditCreateOrConnectWithoutBrokenLinksInput
    upsert?: AuditUpsertWithoutBrokenLinksInput
    connect?: AuditWhereUniqueInput
    update?: XOR<XOR<AuditUpdateToOneWithWhereWithoutBrokenLinksInput, AuditUpdateWithoutBrokenLinksInput>, AuditUncheckedUpdateWithoutBrokenLinksInput>
  }

  export type AuditCreateNestedOneWithoutPerformanceResultsInput = {
    create?: XOR<AuditCreateWithoutPerformanceResultsInput, AuditUncheckedCreateWithoutPerformanceResultsInput>
    connectOrCreate?: AuditCreateOrConnectWithoutPerformanceResultsInput
    connect?: AuditWhereUniqueInput
  }

  export type EnumDeviceFormFactorFieldUpdateOperationsInput = {
    set?: $Enums.DeviceFormFactor
  }

  export type AuditUpdateOneRequiredWithoutPerformanceResultsNestedInput = {
    create?: XOR<AuditCreateWithoutPerformanceResultsInput, AuditUncheckedCreateWithoutPerformanceResultsInput>
    connectOrCreate?: AuditCreateOrConnectWithoutPerformanceResultsInput
    upsert?: AuditUpsertWithoutPerformanceResultsInput
    connect?: AuditWhereUniqueInput
    update?: XOR<XOR<AuditUpdateToOneWithWhereWithoutPerformanceResultsInput, AuditUpdateWithoutPerformanceResultsInput>, AuditUncheckedUpdateWithoutPerformanceResultsInput>
  }

  export type AuditCreateNestedOneWithoutTechnicalSeoResultsInput = {
    create?: XOR<AuditCreateWithoutTechnicalSeoResultsInput, AuditUncheckedCreateWithoutTechnicalSeoResultsInput>
    connectOrCreate?: AuditCreateOrConnectWithoutTechnicalSeoResultsInput
    connect?: AuditWhereUniqueInput
  }

  export type EnumCheckStatusFieldUpdateOperationsInput = {
    set?: $Enums.CheckStatus
  }

  export type AuditUpdateOneRequiredWithoutTechnicalSeoResultsNestedInput = {
    create?: XOR<AuditCreateWithoutTechnicalSeoResultsInput, AuditUncheckedCreateWithoutTechnicalSeoResultsInput>
    connectOrCreate?: AuditCreateOrConnectWithoutTechnicalSeoResultsInput
    upsert?: AuditUpsertWithoutTechnicalSeoResultsInput
    connect?: AuditWhereUniqueInput
    update?: XOR<XOR<AuditUpdateToOneWithWhereWithoutTechnicalSeoResultsInput, AuditUpdateWithoutTechnicalSeoResultsInput>, AuditUncheckedUpdateWithoutTechnicalSeoResultsInput>
  }

  export type AuditCreateNestedOneWithoutAccessibilityIssuesInput = {
    create?: XOR<AuditCreateWithoutAccessibilityIssuesInput, AuditUncheckedCreateWithoutAccessibilityIssuesInput>
    connectOrCreate?: AuditCreateOrConnectWithoutAccessibilityIssuesInput
    connect?: AuditWhereUniqueInput
  }

  export type AuditUpdateOneRequiredWithoutAccessibilityIssuesNestedInput = {
    create?: XOR<AuditCreateWithoutAccessibilityIssuesInput, AuditUncheckedCreateWithoutAccessibilityIssuesInput>
    connectOrCreate?: AuditCreateOrConnectWithoutAccessibilityIssuesInput
    upsert?: AuditUpsertWithoutAccessibilityIssuesInput
    connect?: AuditWhereUniqueInput
    update?: XOR<XOR<AuditUpdateToOneWithWhereWithoutAccessibilityIssuesInput, AuditUpdateWithoutAccessibilityIssuesInput>, AuditUncheckedUpdateWithoutAccessibilityIssuesInput>
  }

  export type WebsiteCreateNestedOneWithoutAuditHistoriesInput = {
    create?: XOR<WebsiteCreateWithoutAuditHistoriesInput, WebsiteUncheckedCreateWithoutAuditHistoriesInput>
    connectOrCreate?: WebsiteCreateOrConnectWithoutAuditHistoriesInput
    connect?: WebsiteWhereUniqueInput
  }

  export type AuditCreateNestedOneWithoutAuditHistoryInput = {
    create?: XOR<AuditCreateWithoutAuditHistoryInput, AuditUncheckedCreateWithoutAuditHistoryInput>
    connectOrCreate?: AuditCreateOrConnectWithoutAuditHistoryInput
    connect?: AuditWhereUniqueInput
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type WebsiteUpdateOneRequiredWithoutAuditHistoriesNestedInput = {
    create?: XOR<WebsiteCreateWithoutAuditHistoriesInput, WebsiteUncheckedCreateWithoutAuditHistoriesInput>
    connectOrCreate?: WebsiteCreateOrConnectWithoutAuditHistoriesInput
    upsert?: WebsiteUpsertWithoutAuditHistoriesInput
    connect?: WebsiteWhereUniqueInput
    update?: XOR<XOR<WebsiteUpdateToOneWithWhereWithoutAuditHistoriesInput, WebsiteUpdateWithoutAuditHistoriesInput>, WebsiteUncheckedUpdateWithoutAuditHistoriesInput>
  }

  export type AuditUpdateOneRequiredWithoutAuditHistoryNestedInput = {
    create?: XOR<AuditCreateWithoutAuditHistoryInput, AuditUncheckedCreateWithoutAuditHistoryInput>
    connectOrCreate?: AuditCreateOrConnectWithoutAuditHistoryInput
    upsert?: AuditUpsertWithoutAuditHistoryInput
    connect?: AuditWhereUniqueInput
    update?: XOR<XOR<AuditUpdateToOneWithWhereWithoutAuditHistoryInput, AuditUpdateWithoutAuditHistoryInput>, AuditUncheckedUpdateWithoutAuditHistoryInput>
  }

  export type AuditCreateNestedOneWithoutReportInput = {
    create?: XOR<AuditCreateWithoutReportInput, AuditUncheckedCreateWithoutReportInput>
    connectOrCreate?: AuditCreateOrConnectWithoutReportInput
    connect?: AuditWhereUniqueInput
  }

  export type AuditUpdateOneRequiredWithoutReportNestedInput = {
    create?: XOR<AuditCreateWithoutReportInput, AuditUncheckedCreateWithoutReportInput>
    connectOrCreate?: AuditCreateOrConnectWithoutReportInput
    upsert?: AuditUpsertWithoutReportInput
    connect?: AuditWhereUniqueInput
    update?: XOR<XOR<AuditUpdateToOneWithWhereWithoutReportInput, AuditUpdateWithoutReportInput>, AuditUncheckedUpdateWithoutReportInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedEnumAuditStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.AuditStatus | EnumAuditStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AuditStatus[] | ListEnumAuditStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AuditStatus[] | ListEnumAuditStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAuditStatusFilter<$PrismaModel> | $Enums.AuditStatus
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedEnumAuditStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AuditStatus | EnumAuditStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AuditStatus[] | ListEnumAuditStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AuditStatus[] | ListEnumAuditStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAuditStatusWithAggregatesFilter<$PrismaModel> | $Enums.AuditStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAuditStatusFilter<$PrismaModel>
    _max?: NestedEnumAuditStatusFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedBoolNullableFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableFilter<$PrismaModel> | boolean | null
  }
  export type NestedJsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedBoolNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableWithAggregatesFilter<$PrismaModel> | boolean | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedBoolNullableFilter<$PrismaModel>
    _max?: NestedBoolNullableFilter<$PrismaModel>
  }

  export type NestedEnumIssueSeverityFilter<$PrismaModel = never> = {
    equals?: $Enums.IssueSeverity | EnumIssueSeverityFieldRefInput<$PrismaModel>
    in?: $Enums.IssueSeverity[] | ListEnumIssueSeverityFieldRefInput<$PrismaModel>
    notIn?: $Enums.IssueSeverity[] | ListEnumIssueSeverityFieldRefInput<$PrismaModel>
    not?: NestedEnumIssueSeverityFilter<$PrismaModel> | $Enums.IssueSeverity
  }

  export type NestedEnumIssueSeverityWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.IssueSeverity | EnumIssueSeverityFieldRefInput<$PrismaModel>
    in?: $Enums.IssueSeverity[] | ListEnumIssueSeverityFieldRefInput<$PrismaModel>
    notIn?: $Enums.IssueSeverity[] | ListEnumIssueSeverityFieldRefInput<$PrismaModel>
    not?: NestedEnumIssueSeverityWithAggregatesFilter<$PrismaModel> | $Enums.IssueSeverity
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumIssueSeverityFilter<$PrismaModel>
    _max?: NestedEnumIssueSeverityFilter<$PrismaModel>
  }

  export type NestedEnumLinkTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.LinkType | EnumLinkTypeFieldRefInput<$PrismaModel>
    in?: $Enums.LinkType[] | ListEnumLinkTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.LinkType[] | ListEnumLinkTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumLinkTypeFilter<$PrismaModel> | $Enums.LinkType
  }

  export type NestedEnumLinkTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.LinkType | EnumLinkTypeFieldRefInput<$PrismaModel>
    in?: $Enums.LinkType[] | ListEnumLinkTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.LinkType[] | ListEnumLinkTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumLinkTypeWithAggregatesFilter<$PrismaModel> | $Enums.LinkType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumLinkTypeFilter<$PrismaModel>
    _max?: NestedEnumLinkTypeFilter<$PrismaModel>
  }

  export type NestedEnumDeviceFormFactorFilter<$PrismaModel = never> = {
    equals?: $Enums.DeviceFormFactor | EnumDeviceFormFactorFieldRefInput<$PrismaModel>
    in?: $Enums.DeviceFormFactor[] | ListEnumDeviceFormFactorFieldRefInput<$PrismaModel>
    notIn?: $Enums.DeviceFormFactor[] | ListEnumDeviceFormFactorFieldRefInput<$PrismaModel>
    not?: NestedEnumDeviceFormFactorFilter<$PrismaModel> | $Enums.DeviceFormFactor
  }

  export type NestedEnumDeviceFormFactorWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.DeviceFormFactor | EnumDeviceFormFactorFieldRefInput<$PrismaModel>
    in?: $Enums.DeviceFormFactor[] | ListEnumDeviceFormFactorFieldRefInput<$PrismaModel>
    notIn?: $Enums.DeviceFormFactor[] | ListEnumDeviceFormFactorFieldRefInput<$PrismaModel>
    not?: NestedEnumDeviceFormFactorWithAggregatesFilter<$PrismaModel> | $Enums.DeviceFormFactor
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumDeviceFormFactorFilter<$PrismaModel>
    _max?: NestedEnumDeviceFormFactorFilter<$PrismaModel>
  }

  export type NestedEnumCheckStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.CheckStatus | EnumCheckStatusFieldRefInput<$PrismaModel>
    in?: $Enums.CheckStatus[] | ListEnumCheckStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.CheckStatus[] | ListEnumCheckStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumCheckStatusFilter<$PrismaModel> | $Enums.CheckStatus
  }

  export type NestedEnumCheckStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.CheckStatus | EnumCheckStatusFieldRefInput<$PrismaModel>
    in?: $Enums.CheckStatus[] | ListEnumCheckStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.CheckStatus[] | ListEnumCheckStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumCheckStatusWithAggregatesFilter<$PrismaModel> | $Enums.CheckStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumCheckStatusFilter<$PrismaModel>
    _max?: NestedEnumCheckStatusFilter<$PrismaModel>
  }
  export type NestedJsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type WebsiteCreateWithoutUserInput = {
    id?: string
    domain: string
    baseUrl: string
    name?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    audits?: AuditCreateNestedManyWithoutWebsiteInput
    auditHistories?: AuditHistoryCreateNestedManyWithoutWebsiteInput
  }

  export type WebsiteUncheckedCreateWithoutUserInput = {
    id?: string
    domain: string
    baseUrl: string
    name?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    audits?: AuditUncheckedCreateNestedManyWithoutWebsiteInput
    auditHistories?: AuditHistoryUncheckedCreateNestedManyWithoutWebsiteInput
  }

  export type WebsiteCreateOrConnectWithoutUserInput = {
    where: WebsiteWhereUniqueInput
    create: XOR<WebsiteCreateWithoutUserInput, WebsiteUncheckedCreateWithoutUserInput>
  }

  export type WebsiteCreateManyUserInputEnvelope = {
    data: WebsiteCreateManyUserInput | WebsiteCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type AuditCreateWithoutUserInput = {
    id?: string
    targetUrl: string
    status?: $Enums.AuditStatus
    progress?: number
    currentStage?: string
    errorMessage?: string | null
    maxPages?: number
    maxDepth?: number
    pagesDiscovered?: number
    pagesCrawled?: number
    crawlDurationMs?: number | null
    overallScore?: number | null
    seoScore?: number | null
    performanceScore?: number | null
    technicalSeoScore?: number | null
    accessibilityScore?: number | null
    linkHealthScore?: number | null
    criticalIssuesCount?: number
    highIssuesCount?: number
    mediumIssuesCount?: number
    lowIssuesCount?: number
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    website: WebsiteCreateNestedOneWithoutAuditsInput
    crawledPages?: CrawledPageCreateNestedManyWithoutAuditInput
    seoIssues?: SEOIssueCreateNestedManyWithoutAuditInput
    brokenLinks?: BrokenLinkCreateNestedManyWithoutAuditInput
    performanceResults?: PerformanceResultCreateNestedManyWithoutAuditInput
    technicalSeoResults?: TechnicalSEOResultCreateNestedManyWithoutAuditInput
    accessibilityIssues?: AccessibilityIssueCreateNestedManyWithoutAuditInput
    auditHistory?: AuditHistoryCreateNestedOneWithoutAuditInput
    report?: ReportCreateNestedOneWithoutAuditInput
  }

  export type AuditUncheckedCreateWithoutUserInput = {
    id?: string
    websiteId: string
    targetUrl: string
    status?: $Enums.AuditStatus
    progress?: number
    currentStage?: string
    errorMessage?: string | null
    maxPages?: number
    maxDepth?: number
    pagesDiscovered?: number
    pagesCrawled?: number
    crawlDurationMs?: number | null
    overallScore?: number | null
    seoScore?: number | null
    performanceScore?: number | null
    technicalSeoScore?: number | null
    accessibilityScore?: number | null
    linkHealthScore?: number | null
    criticalIssuesCount?: number
    highIssuesCount?: number
    mediumIssuesCount?: number
    lowIssuesCount?: number
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    crawledPages?: CrawledPageUncheckedCreateNestedManyWithoutAuditInput
    seoIssues?: SEOIssueUncheckedCreateNestedManyWithoutAuditInput
    brokenLinks?: BrokenLinkUncheckedCreateNestedManyWithoutAuditInput
    performanceResults?: PerformanceResultUncheckedCreateNestedManyWithoutAuditInput
    technicalSeoResults?: TechnicalSEOResultUncheckedCreateNestedManyWithoutAuditInput
    accessibilityIssues?: AccessibilityIssueUncheckedCreateNestedManyWithoutAuditInput
    auditHistory?: AuditHistoryUncheckedCreateNestedOneWithoutAuditInput
    report?: ReportUncheckedCreateNestedOneWithoutAuditInput
  }

  export type AuditCreateOrConnectWithoutUserInput = {
    where: AuditWhereUniqueInput
    create: XOR<AuditCreateWithoutUserInput, AuditUncheckedCreateWithoutUserInput>
  }

  export type AuditCreateManyUserInputEnvelope = {
    data: AuditCreateManyUserInput | AuditCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type WebsiteUpsertWithWhereUniqueWithoutUserInput = {
    where: WebsiteWhereUniqueInput
    update: XOR<WebsiteUpdateWithoutUserInput, WebsiteUncheckedUpdateWithoutUserInput>
    create: XOR<WebsiteCreateWithoutUserInput, WebsiteUncheckedCreateWithoutUserInput>
  }

  export type WebsiteUpdateWithWhereUniqueWithoutUserInput = {
    where: WebsiteWhereUniqueInput
    data: XOR<WebsiteUpdateWithoutUserInput, WebsiteUncheckedUpdateWithoutUserInput>
  }

  export type WebsiteUpdateManyWithWhereWithoutUserInput = {
    where: WebsiteScalarWhereInput
    data: XOR<WebsiteUpdateManyMutationInput, WebsiteUncheckedUpdateManyWithoutUserInput>
  }

  export type WebsiteScalarWhereInput = {
    AND?: WebsiteScalarWhereInput | WebsiteScalarWhereInput[]
    OR?: WebsiteScalarWhereInput[]
    NOT?: WebsiteScalarWhereInput | WebsiteScalarWhereInput[]
    id?: StringFilter<"Website"> | string
    userId?: StringFilter<"Website"> | string
    domain?: StringFilter<"Website"> | string
    baseUrl?: StringFilter<"Website"> | string
    name?: StringNullableFilter<"Website"> | string | null
    createdAt?: DateTimeFilter<"Website"> | Date | string
    updatedAt?: DateTimeFilter<"Website"> | Date | string
  }

  export type AuditUpsertWithWhereUniqueWithoutUserInput = {
    where: AuditWhereUniqueInput
    update: XOR<AuditUpdateWithoutUserInput, AuditUncheckedUpdateWithoutUserInput>
    create: XOR<AuditCreateWithoutUserInput, AuditUncheckedCreateWithoutUserInput>
  }

  export type AuditUpdateWithWhereUniqueWithoutUserInput = {
    where: AuditWhereUniqueInput
    data: XOR<AuditUpdateWithoutUserInput, AuditUncheckedUpdateWithoutUserInput>
  }

  export type AuditUpdateManyWithWhereWithoutUserInput = {
    where: AuditScalarWhereInput
    data: XOR<AuditUpdateManyMutationInput, AuditUncheckedUpdateManyWithoutUserInput>
  }

  export type AuditScalarWhereInput = {
    AND?: AuditScalarWhereInput | AuditScalarWhereInput[]
    OR?: AuditScalarWhereInput[]
    NOT?: AuditScalarWhereInput | AuditScalarWhereInput[]
    id?: StringFilter<"Audit"> | string
    userId?: StringFilter<"Audit"> | string
    websiteId?: StringFilter<"Audit"> | string
    targetUrl?: StringFilter<"Audit"> | string
    status?: EnumAuditStatusFilter<"Audit"> | $Enums.AuditStatus
    progress?: IntFilter<"Audit"> | number
    currentStage?: StringFilter<"Audit"> | string
    errorMessage?: StringNullableFilter<"Audit"> | string | null
    maxPages?: IntFilter<"Audit"> | number
    maxDepth?: IntFilter<"Audit"> | number
    pagesDiscovered?: IntFilter<"Audit"> | number
    pagesCrawled?: IntFilter<"Audit"> | number
    crawlDurationMs?: IntNullableFilter<"Audit"> | number | null
    overallScore?: FloatNullableFilter<"Audit"> | number | null
    seoScore?: FloatNullableFilter<"Audit"> | number | null
    performanceScore?: FloatNullableFilter<"Audit"> | number | null
    technicalSeoScore?: FloatNullableFilter<"Audit"> | number | null
    accessibilityScore?: FloatNullableFilter<"Audit"> | number | null
    linkHealthScore?: FloatNullableFilter<"Audit"> | number | null
    criticalIssuesCount?: IntFilter<"Audit"> | number
    highIssuesCount?: IntFilter<"Audit"> | number
    mediumIssuesCount?: IntFilter<"Audit"> | number
    lowIssuesCount?: IntFilter<"Audit"> | number
    startedAt?: DateTimeNullableFilter<"Audit"> | Date | string | null
    completedAt?: DateTimeNullableFilter<"Audit"> | Date | string | null
    createdAt?: DateTimeFilter<"Audit"> | Date | string
    updatedAt?: DateTimeFilter<"Audit"> | Date | string
  }

  export type UserCreateWithoutWebsitesInput = {
    id?: string
    email: string
    passwordHash: string
    fullName: string
    companyName?: string | null
    agencyLogoUrl?: string | null
    brandPrimaryColor?: string
    reportFooterText?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    audits?: AuditCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutWebsitesInput = {
    id?: string
    email: string
    passwordHash: string
    fullName: string
    companyName?: string | null
    agencyLogoUrl?: string | null
    brandPrimaryColor?: string
    reportFooterText?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    audits?: AuditUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutWebsitesInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutWebsitesInput, UserUncheckedCreateWithoutWebsitesInput>
  }

  export type AuditCreateWithoutWebsiteInput = {
    id?: string
    targetUrl: string
    status?: $Enums.AuditStatus
    progress?: number
    currentStage?: string
    errorMessage?: string | null
    maxPages?: number
    maxDepth?: number
    pagesDiscovered?: number
    pagesCrawled?: number
    crawlDurationMs?: number | null
    overallScore?: number | null
    seoScore?: number | null
    performanceScore?: number | null
    technicalSeoScore?: number | null
    accessibilityScore?: number | null
    linkHealthScore?: number | null
    criticalIssuesCount?: number
    highIssuesCount?: number
    mediumIssuesCount?: number
    lowIssuesCount?: number
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutAuditsInput
    crawledPages?: CrawledPageCreateNestedManyWithoutAuditInput
    seoIssues?: SEOIssueCreateNestedManyWithoutAuditInput
    brokenLinks?: BrokenLinkCreateNestedManyWithoutAuditInput
    performanceResults?: PerformanceResultCreateNestedManyWithoutAuditInput
    technicalSeoResults?: TechnicalSEOResultCreateNestedManyWithoutAuditInput
    accessibilityIssues?: AccessibilityIssueCreateNestedManyWithoutAuditInput
    auditHistory?: AuditHistoryCreateNestedOneWithoutAuditInput
    report?: ReportCreateNestedOneWithoutAuditInput
  }

  export type AuditUncheckedCreateWithoutWebsiteInput = {
    id?: string
    userId: string
    targetUrl: string
    status?: $Enums.AuditStatus
    progress?: number
    currentStage?: string
    errorMessage?: string | null
    maxPages?: number
    maxDepth?: number
    pagesDiscovered?: number
    pagesCrawled?: number
    crawlDurationMs?: number | null
    overallScore?: number | null
    seoScore?: number | null
    performanceScore?: number | null
    technicalSeoScore?: number | null
    accessibilityScore?: number | null
    linkHealthScore?: number | null
    criticalIssuesCount?: number
    highIssuesCount?: number
    mediumIssuesCount?: number
    lowIssuesCount?: number
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    crawledPages?: CrawledPageUncheckedCreateNestedManyWithoutAuditInput
    seoIssues?: SEOIssueUncheckedCreateNestedManyWithoutAuditInput
    brokenLinks?: BrokenLinkUncheckedCreateNestedManyWithoutAuditInput
    performanceResults?: PerformanceResultUncheckedCreateNestedManyWithoutAuditInput
    technicalSeoResults?: TechnicalSEOResultUncheckedCreateNestedManyWithoutAuditInput
    accessibilityIssues?: AccessibilityIssueUncheckedCreateNestedManyWithoutAuditInput
    auditHistory?: AuditHistoryUncheckedCreateNestedOneWithoutAuditInput
    report?: ReportUncheckedCreateNestedOneWithoutAuditInput
  }

  export type AuditCreateOrConnectWithoutWebsiteInput = {
    where: AuditWhereUniqueInput
    create: XOR<AuditCreateWithoutWebsiteInput, AuditUncheckedCreateWithoutWebsiteInput>
  }

  export type AuditCreateManyWebsiteInputEnvelope = {
    data: AuditCreateManyWebsiteInput | AuditCreateManyWebsiteInput[]
    skipDuplicates?: boolean
  }

  export type AuditHistoryCreateWithoutWebsiteInput = {
    id?: string
    overallScore: number
    seoScore: number
    performanceScore: number
    technicalSeoScore: number
    accessibilityScore: number
    linkHealthScore: number
    pagesCrawled: number
    totalIssues: number
    recordedAt?: Date | string
    audit: AuditCreateNestedOneWithoutAuditHistoryInput
  }

  export type AuditHistoryUncheckedCreateWithoutWebsiteInput = {
    id?: string
    auditId: string
    overallScore: number
    seoScore: number
    performanceScore: number
    technicalSeoScore: number
    accessibilityScore: number
    linkHealthScore: number
    pagesCrawled: number
    totalIssues: number
    recordedAt?: Date | string
  }

  export type AuditHistoryCreateOrConnectWithoutWebsiteInput = {
    where: AuditHistoryWhereUniqueInput
    create: XOR<AuditHistoryCreateWithoutWebsiteInput, AuditHistoryUncheckedCreateWithoutWebsiteInput>
  }

  export type AuditHistoryCreateManyWebsiteInputEnvelope = {
    data: AuditHistoryCreateManyWebsiteInput | AuditHistoryCreateManyWebsiteInput[]
    skipDuplicates?: boolean
  }

  export type UserUpsertWithoutWebsitesInput = {
    update: XOR<UserUpdateWithoutWebsitesInput, UserUncheckedUpdateWithoutWebsitesInput>
    create: XOR<UserCreateWithoutWebsitesInput, UserUncheckedCreateWithoutWebsitesInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutWebsitesInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutWebsitesInput, UserUncheckedUpdateWithoutWebsitesInput>
  }

  export type UserUpdateWithoutWebsitesInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    companyName?: NullableStringFieldUpdateOperationsInput | string | null
    agencyLogoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    brandPrimaryColor?: StringFieldUpdateOperationsInput | string
    reportFooterText?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    audits?: AuditUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutWebsitesInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    companyName?: NullableStringFieldUpdateOperationsInput | string | null
    agencyLogoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    brandPrimaryColor?: StringFieldUpdateOperationsInput | string
    reportFooterText?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    audits?: AuditUncheckedUpdateManyWithoutUserNestedInput
  }

  export type AuditUpsertWithWhereUniqueWithoutWebsiteInput = {
    where: AuditWhereUniqueInput
    update: XOR<AuditUpdateWithoutWebsiteInput, AuditUncheckedUpdateWithoutWebsiteInput>
    create: XOR<AuditCreateWithoutWebsiteInput, AuditUncheckedCreateWithoutWebsiteInput>
  }

  export type AuditUpdateWithWhereUniqueWithoutWebsiteInput = {
    where: AuditWhereUniqueInput
    data: XOR<AuditUpdateWithoutWebsiteInput, AuditUncheckedUpdateWithoutWebsiteInput>
  }

  export type AuditUpdateManyWithWhereWithoutWebsiteInput = {
    where: AuditScalarWhereInput
    data: XOR<AuditUpdateManyMutationInput, AuditUncheckedUpdateManyWithoutWebsiteInput>
  }

  export type AuditHistoryUpsertWithWhereUniqueWithoutWebsiteInput = {
    where: AuditHistoryWhereUniqueInput
    update: XOR<AuditHistoryUpdateWithoutWebsiteInput, AuditHistoryUncheckedUpdateWithoutWebsiteInput>
    create: XOR<AuditHistoryCreateWithoutWebsiteInput, AuditHistoryUncheckedCreateWithoutWebsiteInput>
  }

  export type AuditHistoryUpdateWithWhereUniqueWithoutWebsiteInput = {
    where: AuditHistoryWhereUniqueInput
    data: XOR<AuditHistoryUpdateWithoutWebsiteInput, AuditHistoryUncheckedUpdateWithoutWebsiteInput>
  }

  export type AuditHistoryUpdateManyWithWhereWithoutWebsiteInput = {
    where: AuditHistoryScalarWhereInput
    data: XOR<AuditHistoryUpdateManyMutationInput, AuditHistoryUncheckedUpdateManyWithoutWebsiteInput>
  }

  export type AuditHistoryScalarWhereInput = {
    AND?: AuditHistoryScalarWhereInput | AuditHistoryScalarWhereInput[]
    OR?: AuditHistoryScalarWhereInput[]
    NOT?: AuditHistoryScalarWhereInput | AuditHistoryScalarWhereInput[]
    id?: StringFilter<"AuditHistory"> | string
    websiteId?: StringFilter<"AuditHistory"> | string
    auditId?: StringFilter<"AuditHistory"> | string
    overallScore?: FloatFilter<"AuditHistory"> | number
    seoScore?: FloatFilter<"AuditHistory"> | number
    performanceScore?: FloatFilter<"AuditHistory"> | number
    technicalSeoScore?: FloatFilter<"AuditHistory"> | number
    accessibilityScore?: FloatFilter<"AuditHistory"> | number
    linkHealthScore?: FloatFilter<"AuditHistory"> | number
    pagesCrawled?: IntFilter<"AuditHistory"> | number
    totalIssues?: IntFilter<"AuditHistory"> | number
    recordedAt?: DateTimeFilter<"AuditHistory"> | Date | string
  }

  export type UserCreateWithoutAuditsInput = {
    id?: string
    email: string
    passwordHash: string
    fullName: string
    companyName?: string | null
    agencyLogoUrl?: string | null
    brandPrimaryColor?: string
    reportFooterText?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    websites?: WebsiteCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutAuditsInput = {
    id?: string
    email: string
    passwordHash: string
    fullName: string
    companyName?: string | null
    agencyLogoUrl?: string | null
    brandPrimaryColor?: string
    reportFooterText?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    websites?: WebsiteUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutAuditsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutAuditsInput, UserUncheckedCreateWithoutAuditsInput>
  }

  export type WebsiteCreateWithoutAuditsInput = {
    id?: string
    domain: string
    baseUrl: string
    name?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutWebsitesInput
    auditHistories?: AuditHistoryCreateNestedManyWithoutWebsiteInput
  }

  export type WebsiteUncheckedCreateWithoutAuditsInput = {
    id?: string
    userId: string
    domain: string
    baseUrl: string
    name?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    auditHistories?: AuditHistoryUncheckedCreateNestedManyWithoutWebsiteInput
  }

  export type WebsiteCreateOrConnectWithoutAuditsInput = {
    where: WebsiteWhereUniqueInput
    create: XOR<WebsiteCreateWithoutAuditsInput, WebsiteUncheckedCreateWithoutAuditsInput>
  }

  export type CrawledPageCreateWithoutAuditInput = {
    id?: string
    url: string
    normalizedUrl: string
    depth?: number
    statusCode?: number | null
    redirectChain?: NullableJsonNullValueInput | InputJsonValue
    contentType?: string | null
    responseTimeMs?: number | null
    pageSizeBytes?: number | null
    title?: string | null
    metaDescription?: string | null
    canonicalUrl?: string | null
    robotsMeta?: string | null
    xRobotsTag?: string | null
    h1Tags?: CrawledPageCreateh1TagsInput | string[]
    h2Count?: number
    wordCount?: number
    imagesTotal?: number
    imagesMissingAlt?: number
    internalLinks?: number
    externalLinks?: number
    hasViewport?: boolean
    hasLangAttr?: boolean
    jsonLdValid?: boolean | null
    createdAt?: Date | string
    seoIssues?: SEOIssueCreateNestedManyWithoutCrawledPageInput
  }

  export type CrawledPageUncheckedCreateWithoutAuditInput = {
    id?: string
    url: string
    normalizedUrl: string
    depth?: number
    statusCode?: number | null
    redirectChain?: NullableJsonNullValueInput | InputJsonValue
    contentType?: string | null
    responseTimeMs?: number | null
    pageSizeBytes?: number | null
    title?: string | null
    metaDescription?: string | null
    canonicalUrl?: string | null
    robotsMeta?: string | null
    xRobotsTag?: string | null
    h1Tags?: CrawledPageCreateh1TagsInput | string[]
    h2Count?: number
    wordCount?: number
    imagesTotal?: number
    imagesMissingAlt?: number
    internalLinks?: number
    externalLinks?: number
    hasViewport?: boolean
    hasLangAttr?: boolean
    jsonLdValid?: boolean | null
    createdAt?: Date | string
    seoIssues?: SEOIssueUncheckedCreateNestedManyWithoutCrawledPageInput
  }

  export type CrawledPageCreateOrConnectWithoutAuditInput = {
    where: CrawledPageWhereUniqueInput
    create: XOR<CrawledPageCreateWithoutAuditInput, CrawledPageUncheckedCreateWithoutAuditInput>
  }

  export type CrawledPageCreateManyAuditInputEnvelope = {
    data: CrawledPageCreateManyAuditInput | CrawledPageCreateManyAuditInput[]
    skipDuplicates?: boolean
  }

  export type SEOIssueCreateWithoutAuditInput = {
    id?: string
    category: string
    code: string
    title: string
    description: string
    affectedUrl: string
    severity: $Enums.IssueSeverity
    explanation: string
    recommendation: string
    isInconclusive?: boolean
    createdAt?: Date | string
    crawledPage?: CrawledPageCreateNestedOneWithoutSeoIssuesInput
  }

  export type SEOIssueUncheckedCreateWithoutAuditInput = {
    id?: string
    crawledPageId?: string | null
    category: string
    code: string
    title: string
    description: string
    affectedUrl: string
    severity: $Enums.IssueSeverity
    explanation: string
    recommendation: string
    isInconclusive?: boolean
    createdAt?: Date | string
  }

  export type SEOIssueCreateOrConnectWithoutAuditInput = {
    where: SEOIssueWhereUniqueInput
    create: XOR<SEOIssueCreateWithoutAuditInput, SEOIssueUncheckedCreateWithoutAuditInput>
  }

  export type SEOIssueCreateManyAuditInputEnvelope = {
    data: SEOIssueCreateManyAuditInput | SEOIssueCreateManyAuditInput[]
    skipDuplicates?: boolean
  }

  export type BrokenLinkCreateWithoutAuditInput = {
    id?: string
    sourceUrl: string
    destinationUrl: string
    anchorText?: string | null
    statusCode?: number | null
    errorReason?: string | null
    linkType: $Enums.LinkType
    redirectCount?: number
    severity: $Enums.IssueSeverity
    recommendation: string
    createdAt?: Date | string
  }

  export type BrokenLinkUncheckedCreateWithoutAuditInput = {
    id?: string
    sourceUrl: string
    destinationUrl: string
    anchorText?: string | null
    statusCode?: number | null
    errorReason?: string | null
    linkType: $Enums.LinkType
    redirectCount?: number
    severity: $Enums.IssueSeverity
    recommendation: string
    createdAt?: Date | string
  }

  export type BrokenLinkCreateOrConnectWithoutAuditInput = {
    where: BrokenLinkWhereUniqueInput
    create: XOR<BrokenLinkCreateWithoutAuditInput, BrokenLinkUncheckedCreateWithoutAuditInput>
  }

  export type BrokenLinkCreateManyAuditInputEnvelope = {
    data: BrokenLinkCreateManyAuditInput | BrokenLinkCreateManyAuditInput[]
    skipDuplicates?: boolean
  }

  export type PerformanceResultCreateWithoutAuditInput = {
    id?: string
    testedUrl: string
    formFactor: $Enums.DeviceFormFactor
    performanceScore?: number | null
    accessibilityScore?: number | null
    bestPracticesScore?: number | null
    seoScore?: number | null
    fcpMs?: number | null
    lcpMs?: number | null
    speedIndexMs?: number | null
    tbtMs?: number | null
    cls?: number | null
    pageWeightBytes?: number | null
    networkRequests?: number | null
    opportunities?: NullableJsonNullValueInput | InputJsonValue
    diagnostics?: NullableJsonNullValueInput | InputJsonValue
    disclaimer?: string
    createdAt?: Date | string
  }

  export type PerformanceResultUncheckedCreateWithoutAuditInput = {
    id?: string
    testedUrl: string
    formFactor: $Enums.DeviceFormFactor
    performanceScore?: number | null
    accessibilityScore?: number | null
    bestPracticesScore?: number | null
    seoScore?: number | null
    fcpMs?: number | null
    lcpMs?: number | null
    speedIndexMs?: number | null
    tbtMs?: number | null
    cls?: number | null
    pageWeightBytes?: number | null
    networkRequests?: number | null
    opportunities?: NullableJsonNullValueInput | InputJsonValue
    diagnostics?: NullableJsonNullValueInput | InputJsonValue
    disclaimer?: string
    createdAt?: Date | string
  }

  export type PerformanceResultCreateOrConnectWithoutAuditInput = {
    where: PerformanceResultWhereUniqueInput
    create: XOR<PerformanceResultCreateWithoutAuditInput, PerformanceResultUncheckedCreateWithoutAuditInput>
  }

  export type PerformanceResultCreateManyAuditInputEnvelope = {
    data: PerformanceResultCreateManyAuditInput | PerformanceResultCreateManyAuditInput[]
    skipDuplicates?: boolean
  }

  export type TechnicalSEOResultCreateWithoutAuditInput = {
    id?: string
    checkKey: string
    checkName: string
    status: $Enums.CheckStatus
    details: string
    explanation: string
    recommendation: string
    createdAt?: Date | string
  }

  export type TechnicalSEOResultUncheckedCreateWithoutAuditInput = {
    id?: string
    checkKey: string
    checkName: string
    status: $Enums.CheckStatus
    details: string
    explanation: string
    recommendation: string
    createdAt?: Date | string
  }

  export type TechnicalSEOResultCreateOrConnectWithoutAuditInput = {
    where: TechnicalSEOResultWhereUniqueInput
    create: XOR<TechnicalSEOResultCreateWithoutAuditInput, TechnicalSEOResultUncheckedCreateWithoutAuditInput>
  }

  export type TechnicalSEOResultCreateManyAuditInputEnvelope = {
    data: TechnicalSEOResultCreateManyAuditInput | TechnicalSEOResultCreateManyAuditInput[]
    skipDuplicates?: boolean
  }

  export type AccessibilityIssueCreateWithoutAuditInput = {
    id?: string
    testedUrl: string
    ruleId: string
    impact: $Enums.IssueSeverity
    title: string
    description: string
    affectedElements: JsonNullValueInput | InputJsonValue
    nodesCount?: number
    recommendation: string
    createdAt?: Date | string
  }

  export type AccessibilityIssueUncheckedCreateWithoutAuditInput = {
    id?: string
    testedUrl: string
    ruleId: string
    impact: $Enums.IssueSeverity
    title: string
    description: string
    affectedElements: JsonNullValueInput | InputJsonValue
    nodesCount?: number
    recommendation: string
    createdAt?: Date | string
  }

  export type AccessibilityIssueCreateOrConnectWithoutAuditInput = {
    where: AccessibilityIssueWhereUniqueInput
    create: XOR<AccessibilityIssueCreateWithoutAuditInput, AccessibilityIssueUncheckedCreateWithoutAuditInput>
  }

  export type AccessibilityIssueCreateManyAuditInputEnvelope = {
    data: AccessibilityIssueCreateManyAuditInput | AccessibilityIssueCreateManyAuditInput[]
    skipDuplicates?: boolean
  }

  export type AuditHistoryCreateWithoutAuditInput = {
    id?: string
    overallScore: number
    seoScore: number
    performanceScore: number
    technicalSeoScore: number
    accessibilityScore: number
    linkHealthScore: number
    pagesCrawled: number
    totalIssues: number
    recordedAt?: Date | string
    website: WebsiteCreateNestedOneWithoutAuditHistoriesInput
  }

  export type AuditHistoryUncheckedCreateWithoutAuditInput = {
    id?: string
    websiteId: string
    overallScore: number
    seoScore: number
    performanceScore: number
    technicalSeoScore: number
    accessibilityScore: number
    linkHealthScore: number
    pagesCrawled: number
    totalIssues: number
    recordedAt?: Date | string
  }

  export type AuditHistoryCreateOrConnectWithoutAuditInput = {
    where: AuditHistoryWhereUniqueInput
    create: XOR<AuditHistoryCreateWithoutAuditInput, AuditHistoryUncheckedCreateWithoutAuditInput>
  }

  export type ReportCreateWithoutAuditInput = {
    id?: string
    shareToken?: string
    isPublic?: boolean
    expiresAt?: Date | string | null
    summaryJson: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type ReportUncheckedCreateWithoutAuditInput = {
    id?: string
    shareToken?: string
    isPublic?: boolean
    expiresAt?: Date | string | null
    summaryJson: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type ReportCreateOrConnectWithoutAuditInput = {
    where: ReportWhereUniqueInput
    create: XOR<ReportCreateWithoutAuditInput, ReportUncheckedCreateWithoutAuditInput>
  }

  export type UserUpsertWithoutAuditsInput = {
    update: XOR<UserUpdateWithoutAuditsInput, UserUncheckedUpdateWithoutAuditsInput>
    create: XOR<UserCreateWithoutAuditsInput, UserUncheckedCreateWithoutAuditsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutAuditsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutAuditsInput, UserUncheckedUpdateWithoutAuditsInput>
  }

  export type UserUpdateWithoutAuditsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    companyName?: NullableStringFieldUpdateOperationsInput | string | null
    agencyLogoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    brandPrimaryColor?: StringFieldUpdateOperationsInput | string
    reportFooterText?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    websites?: WebsiteUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutAuditsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    companyName?: NullableStringFieldUpdateOperationsInput | string | null
    agencyLogoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    brandPrimaryColor?: StringFieldUpdateOperationsInput | string
    reportFooterText?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    websites?: WebsiteUncheckedUpdateManyWithoutUserNestedInput
  }

  export type WebsiteUpsertWithoutAuditsInput = {
    update: XOR<WebsiteUpdateWithoutAuditsInput, WebsiteUncheckedUpdateWithoutAuditsInput>
    create: XOR<WebsiteCreateWithoutAuditsInput, WebsiteUncheckedCreateWithoutAuditsInput>
    where?: WebsiteWhereInput
  }

  export type WebsiteUpdateToOneWithWhereWithoutAuditsInput = {
    where?: WebsiteWhereInput
    data: XOR<WebsiteUpdateWithoutAuditsInput, WebsiteUncheckedUpdateWithoutAuditsInput>
  }

  export type WebsiteUpdateWithoutAuditsInput = {
    id?: StringFieldUpdateOperationsInput | string
    domain?: StringFieldUpdateOperationsInput | string
    baseUrl?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutWebsitesNestedInput
    auditHistories?: AuditHistoryUpdateManyWithoutWebsiteNestedInput
  }

  export type WebsiteUncheckedUpdateWithoutAuditsInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    domain?: StringFieldUpdateOperationsInput | string
    baseUrl?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    auditHistories?: AuditHistoryUncheckedUpdateManyWithoutWebsiteNestedInput
  }

  export type CrawledPageUpsertWithWhereUniqueWithoutAuditInput = {
    where: CrawledPageWhereUniqueInput
    update: XOR<CrawledPageUpdateWithoutAuditInput, CrawledPageUncheckedUpdateWithoutAuditInput>
    create: XOR<CrawledPageCreateWithoutAuditInput, CrawledPageUncheckedCreateWithoutAuditInput>
  }

  export type CrawledPageUpdateWithWhereUniqueWithoutAuditInput = {
    where: CrawledPageWhereUniqueInput
    data: XOR<CrawledPageUpdateWithoutAuditInput, CrawledPageUncheckedUpdateWithoutAuditInput>
  }

  export type CrawledPageUpdateManyWithWhereWithoutAuditInput = {
    where: CrawledPageScalarWhereInput
    data: XOR<CrawledPageUpdateManyMutationInput, CrawledPageUncheckedUpdateManyWithoutAuditInput>
  }

  export type CrawledPageScalarWhereInput = {
    AND?: CrawledPageScalarWhereInput | CrawledPageScalarWhereInput[]
    OR?: CrawledPageScalarWhereInput[]
    NOT?: CrawledPageScalarWhereInput | CrawledPageScalarWhereInput[]
    id?: StringFilter<"CrawledPage"> | string
    auditId?: StringFilter<"CrawledPage"> | string
    url?: StringFilter<"CrawledPage"> | string
    normalizedUrl?: StringFilter<"CrawledPage"> | string
    depth?: IntFilter<"CrawledPage"> | number
    statusCode?: IntNullableFilter<"CrawledPage"> | number | null
    redirectChain?: JsonNullableFilter<"CrawledPage">
    contentType?: StringNullableFilter<"CrawledPage"> | string | null
    responseTimeMs?: IntNullableFilter<"CrawledPage"> | number | null
    pageSizeBytes?: IntNullableFilter<"CrawledPage"> | number | null
    title?: StringNullableFilter<"CrawledPage"> | string | null
    metaDescription?: StringNullableFilter<"CrawledPage"> | string | null
    canonicalUrl?: StringNullableFilter<"CrawledPage"> | string | null
    robotsMeta?: StringNullableFilter<"CrawledPage"> | string | null
    xRobotsTag?: StringNullableFilter<"CrawledPage"> | string | null
    h1Tags?: StringNullableListFilter<"CrawledPage">
    h2Count?: IntFilter<"CrawledPage"> | number
    wordCount?: IntFilter<"CrawledPage"> | number
    imagesTotal?: IntFilter<"CrawledPage"> | number
    imagesMissingAlt?: IntFilter<"CrawledPage"> | number
    internalLinks?: IntFilter<"CrawledPage"> | number
    externalLinks?: IntFilter<"CrawledPage"> | number
    hasViewport?: BoolFilter<"CrawledPage"> | boolean
    hasLangAttr?: BoolFilter<"CrawledPage"> | boolean
    jsonLdValid?: BoolNullableFilter<"CrawledPage"> | boolean | null
    createdAt?: DateTimeFilter<"CrawledPage"> | Date | string
  }

  export type SEOIssueUpsertWithWhereUniqueWithoutAuditInput = {
    where: SEOIssueWhereUniqueInput
    update: XOR<SEOIssueUpdateWithoutAuditInput, SEOIssueUncheckedUpdateWithoutAuditInput>
    create: XOR<SEOIssueCreateWithoutAuditInput, SEOIssueUncheckedCreateWithoutAuditInput>
  }

  export type SEOIssueUpdateWithWhereUniqueWithoutAuditInput = {
    where: SEOIssueWhereUniqueInput
    data: XOR<SEOIssueUpdateWithoutAuditInput, SEOIssueUncheckedUpdateWithoutAuditInput>
  }

  export type SEOIssueUpdateManyWithWhereWithoutAuditInput = {
    where: SEOIssueScalarWhereInput
    data: XOR<SEOIssueUpdateManyMutationInput, SEOIssueUncheckedUpdateManyWithoutAuditInput>
  }

  export type SEOIssueScalarWhereInput = {
    AND?: SEOIssueScalarWhereInput | SEOIssueScalarWhereInput[]
    OR?: SEOIssueScalarWhereInput[]
    NOT?: SEOIssueScalarWhereInput | SEOIssueScalarWhereInput[]
    id?: StringFilter<"SEOIssue"> | string
    auditId?: StringFilter<"SEOIssue"> | string
    crawledPageId?: StringNullableFilter<"SEOIssue"> | string | null
    category?: StringFilter<"SEOIssue"> | string
    code?: StringFilter<"SEOIssue"> | string
    title?: StringFilter<"SEOIssue"> | string
    description?: StringFilter<"SEOIssue"> | string
    affectedUrl?: StringFilter<"SEOIssue"> | string
    severity?: EnumIssueSeverityFilter<"SEOIssue"> | $Enums.IssueSeverity
    explanation?: StringFilter<"SEOIssue"> | string
    recommendation?: StringFilter<"SEOIssue"> | string
    isInconclusive?: BoolFilter<"SEOIssue"> | boolean
    createdAt?: DateTimeFilter<"SEOIssue"> | Date | string
  }

  export type BrokenLinkUpsertWithWhereUniqueWithoutAuditInput = {
    where: BrokenLinkWhereUniqueInput
    update: XOR<BrokenLinkUpdateWithoutAuditInput, BrokenLinkUncheckedUpdateWithoutAuditInput>
    create: XOR<BrokenLinkCreateWithoutAuditInput, BrokenLinkUncheckedCreateWithoutAuditInput>
  }

  export type BrokenLinkUpdateWithWhereUniqueWithoutAuditInput = {
    where: BrokenLinkWhereUniqueInput
    data: XOR<BrokenLinkUpdateWithoutAuditInput, BrokenLinkUncheckedUpdateWithoutAuditInput>
  }

  export type BrokenLinkUpdateManyWithWhereWithoutAuditInput = {
    where: BrokenLinkScalarWhereInput
    data: XOR<BrokenLinkUpdateManyMutationInput, BrokenLinkUncheckedUpdateManyWithoutAuditInput>
  }

  export type BrokenLinkScalarWhereInput = {
    AND?: BrokenLinkScalarWhereInput | BrokenLinkScalarWhereInput[]
    OR?: BrokenLinkScalarWhereInput[]
    NOT?: BrokenLinkScalarWhereInput | BrokenLinkScalarWhereInput[]
    id?: StringFilter<"BrokenLink"> | string
    auditId?: StringFilter<"BrokenLink"> | string
    sourceUrl?: StringFilter<"BrokenLink"> | string
    destinationUrl?: StringFilter<"BrokenLink"> | string
    anchorText?: StringNullableFilter<"BrokenLink"> | string | null
    statusCode?: IntNullableFilter<"BrokenLink"> | number | null
    errorReason?: StringNullableFilter<"BrokenLink"> | string | null
    linkType?: EnumLinkTypeFilter<"BrokenLink"> | $Enums.LinkType
    redirectCount?: IntFilter<"BrokenLink"> | number
    severity?: EnumIssueSeverityFilter<"BrokenLink"> | $Enums.IssueSeverity
    recommendation?: StringFilter<"BrokenLink"> | string
    createdAt?: DateTimeFilter<"BrokenLink"> | Date | string
  }

  export type PerformanceResultUpsertWithWhereUniqueWithoutAuditInput = {
    where: PerformanceResultWhereUniqueInput
    update: XOR<PerformanceResultUpdateWithoutAuditInput, PerformanceResultUncheckedUpdateWithoutAuditInput>
    create: XOR<PerformanceResultCreateWithoutAuditInput, PerformanceResultUncheckedCreateWithoutAuditInput>
  }

  export type PerformanceResultUpdateWithWhereUniqueWithoutAuditInput = {
    where: PerformanceResultWhereUniqueInput
    data: XOR<PerformanceResultUpdateWithoutAuditInput, PerformanceResultUncheckedUpdateWithoutAuditInput>
  }

  export type PerformanceResultUpdateManyWithWhereWithoutAuditInput = {
    where: PerformanceResultScalarWhereInput
    data: XOR<PerformanceResultUpdateManyMutationInput, PerformanceResultUncheckedUpdateManyWithoutAuditInput>
  }

  export type PerformanceResultScalarWhereInput = {
    AND?: PerformanceResultScalarWhereInput | PerformanceResultScalarWhereInput[]
    OR?: PerformanceResultScalarWhereInput[]
    NOT?: PerformanceResultScalarWhereInput | PerformanceResultScalarWhereInput[]
    id?: StringFilter<"PerformanceResult"> | string
    auditId?: StringFilter<"PerformanceResult"> | string
    testedUrl?: StringFilter<"PerformanceResult"> | string
    formFactor?: EnumDeviceFormFactorFilter<"PerformanceResult"> | $Enums.DeviceFormFactor
    performanceScore?: FloatNullableFilter<"PerformanceResult"> | number | null
    accessibilityScore?: FloatNullableFilter<"PerformanceResult"> | number | null
    bestPracticesScore?: FloatNullableFilter<"PerformanceResult"> | number | null
    seoScore?: FloatNullableFilter<"PerformanceResult"> | number | null
    fcpMs?: FloatNullableFilter<"PerformanceResult"> | number | null
    lcpMs?: FloatNullableFilter<"PerformanceResult"> | number | null
    speedIndexMs?: FloatNullableFilter<"PerformanceResult"> | number | null
    tbtMs?: FloatNullableFilter<"PerformanceResult"> | number | null
    cls?: FloatNullableFilter<"PerformanceResult"> | number | null
    pageWeightBytes?: IntNullableFilter<"PerformanceResult"> | number | null
    networkRequests?: IntNullableFilter<"PerformanceResult"> | number | null
    opportunities?: JsonNullableFilter<"PerformanceResult">
    diagnostics?: JsonNullableFilter<"PerformanceResult">
    disclaimer?: StringFilter<"PerformanceResult"> | string
    createdAt?: DateTimeFilter<"PerformanceResult"> | Date | string
  }

  export type TechnicalSEOResultUpsertWithWhereUniqueWithoutAuditInput = {
    where: TechnicalSEOResultWhereUniqueInput
    update: XOR<TechnicalSEOResultUpdateWithoutAuditInput, TechnicalSEOResultUncheckedUpdateWithoutAuditInput>
    create: XOR<TechnicalSEOResultCreateWithoutAuditInput, TechnicalSEOResultUncheckedCreateWithoutAuditInput>
  }

  export type TechnicalSEOResultUpdateWithWhereUniqueWithoutAuditInput = {
    where: TechnicalSEOResultWhereUniqueInput
    data: XOR<TechnicalSEOResultUpdateWithoutAuditInput, TechnicalSEOResultUncheckedUpdateWithoutAuditInput>
  }

  export type TechnicalSEOResultUpdateManyWithWhereWithoutAuditInput = {
    where: TechnicalSEOResultScalarWhereInput
    data: XOR<TechnicalSEOResultUpdateManyMutationInput, TechnicalSEOResultUncheckedUpdateManyWithoutAuditInput>
  }

  export type TechnicalSEOResultScalarWhereInput = {
    AND?: TechnicalSEOResultScalarWhereInput | TechnicalSEOResultScalarWhereInput[]
    OR?: TechnicalSEOResultScalarWhereInput[]
    NOT?: TechnicalSEOResultScalarWhereInput | TechnicalSEOResultScalarWhereInput[]
    id?: StringFilter<"TechnicalSEOResult"> | string
    auditId?: StringFilter<"TechnicalSEOResult"> | string
    checkKey?: StringFilter<"TechnicalSEOResult"> | string
    checkName?: StringFilter<"TechnicalSEOResult"> | string
    status?: EnumCheckStatusFilter<"TechnicalSEOResult"> | $Enums.CheckStatus
    details?: StringFilter<"TechnicalSEOResult"> | string
    explanation?: StringFilter<"TechnicalSEOResult"> | string
    recommendation?: StringFilter<"TechnicalSEOResult"> | string
    createdAt?: DateTimeFilter<"TechnicalSEOResult"> | Date | string
  }

  export type AccessibilityIssueUpsertWithWhereUniqueWithoutAuditInput = {
    where: AccessibilityIssueWhereUniqueInput
    update: XOR<AccessibilityIssueUpdateWithoutAuditInput, AccessibilityIssueUncheckedUpdateWithoutAuditInput>
    create: XOR<AccessibilityIssueCreateWithoutAuditInput, AccessibilityIssueUncheckedCreateWithoutAuditInput>
  }

  export type AccessibilityIssueUpdateWithWhereUniqueWithoutAuditInput = {
    where: AccessibilityIssueWhereUniqueInput
    data: XOR<AccessibilityIssueUpdateWithoutAuditInput, AccessibilityIssueUncheckedUpdateWithoutAuditInput>
  }

  export type AccessibilityIssueUpdateManyWithWhereWithoutAuditInput = {
    where: AccessibilityIssueScalarWhereInput
    data: XOR<AccessibilityIssueUpdateManyMutationInput, AccessibilityIssueUncheckedUpdateManyWithoutAuditInput>
  }

  export type AccessibilityIssueScalarWhereInput = {
    AND?: AccessibilityIssueScalarWhereInput | AccessibilityIssueScalarWhereInput[]
    OR?: AccessibilityIssueScalarWhereInput[]
    NOT?: AccessibilityIssueScalarWhereInput | AccessibilityIssueScalarWhereInput[]
    id?: StringFilter<"AccessibilityIssue"> | string
    auditId?: StringFilter<"AccessibilityIssue"> | string
    testedUrl?: StringFilter<"AccessibilityIssue"> | string
    ruleId?: StringFilter<"AccessibilityIssue"> | string
    impact?: EnumIssueSeverityFilter<"AccessibilityIssue"> | $Enums.IssueSeverity
    title?: StringFilter<"AccessibilityIssue"> | string
    description?: StringFilter<"AccessibilityIssue"> | string
    affectedElements?: JsonFilter<"AccessibilityIssue">
    nodesCount?: IntFilter<"AccessibilityIssue"> | number
    recommendation?: StringFilter<"AccessibilityIssue"> | string
    createdAt?: DateTimeFilter<"AccessibilityIssue"> | Date | string
  }

  export type AuditHistoryUpsertWithoutAuditInput = {
    update: XOR<AuditHistoryUpdateWithoutAuditInput, AuditHistoryUncheckedUpdateWithoutAuditInput>
    create: XOR<AuditHistoryCreateWithoutAuditInput, AuditHistoryUncheckedCreateWithoutAuditInput>
    where?: AuditHistoryWhereInput
  }

  export type AuditHistoryUpdateToOneWithWhereWithoutAuditInput = {
    where?: AuditHistoryWhereInput
    data: XOR<AuditHistoryUpdateWithoutAuditInput, AuditHistoryUncheckedUpdateWithoutAuditInput>
  }

  export type AuditHistoryUpdateWithoutAuditInput = {
    id?: StringFieldUpdateOperationsInput | string
    overallScore?: FloatFieldUpdateOperationsInput | number
    seoScore?: FloatFieldUpdateOperationsInput | number
    performanceScore?: FloatFieldUpdateOperationsInput | number
    technicalSeoScore?: FloatFieldUpdateOperationsInput | number
    accessibilityScore?: FloatFieldUpdateOperationsInput | number
    linkHealthScore?: FloatFieldUpdateOperationsInput | number
    pagesCrawled?: IntFieldUpdateOperationsInput | number
    totalIssues?: IntFieldUpdateOperationsInput | number
    recordedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    website?: WebsiteUpdateOneRequiredWithoutAuditHistoriesNestedInput
  }

  export type AuditHistoryUncheckedUpdateWithoutAuditInput = {
    id?: StringFieldUpdateOperationsInput | string
    websiteId?: StringFieldUpdateOperationsInput | string
    overallScore?: FloatFieldUpdateOperationsInput | number
    seoScore?: FloatFieldUpdateOperationsInput | number
    performanceScore?: FloatFieldUpdateOperationsInput | number
    technicalSeoScore?: FloatFieldUpdateOperationsInput | number
    accessibilityScore?: FloatFieldUpdateOperationsInput | number
    linkHealthScore?: FloatFieldUpdateOperationsInput | number
    pagesCrawled?: IntFieldUpdateOperationsInput | number
    totalIssues?: IntFieldUpdateOperationsInput | number
    recordedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ReportUpsertWithoutAuditInput = {
    update: XOR<ReportUpdateWithoutAuditInput, ReportUncheckedUpdateWithoutAuditInput>
    create: XOR<ReportCreateWithoutAuditInput, ReportUncheckedCreateWithoutAuditInput>
    where?: ReportWhereInput
  }

  export type ReportUpdateToOneWithWhereWithoutAuditInput = {
    where?: ReportWhereInput
    data: XOR<ReportUpdateWithoutAuditInput, ReportUncheckedUpdateWithoutAuditInput>
  }

  export type ReportUpdateWithoutAuditInput = {
    id?: StringFieldUpdateOperationsInput | string
    shareToken?: StringFieldUpdateOperationsInput | string
    isPublic?: BoolFieldUpdateOperationsInput | boolean
    expiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    summaryJson?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ReportUncheckedUpdateWithoutAuditInput = {
    id?: StringFieldUpdateOperationsInput | string
    shareToken?: StringFieldUpdateOperationsInput | string
    isPublic?: BoolFieldUpdateOperationsInput | boolean
    expiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    summaryJson?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditCreateWithoutCrawledPagesInput = {
    id?: string
    targetUrl: string
    status?: $Enums.AuditStatus
    progress?: number
    currentStage?: string
    errorMessage?: string | null
    maxPages?: number
    maxDepth?: number
    pagesDiscovered?: number
    pagesCrawled?: number
    crawlDurationMs?: number | null
    overallScore?: number | null
    seoScore?: number | null
    performanceScore?: number | null
    technicalSeoScore?: number | null
    accessibilityScore?: number | null
    linkHealthScore?: number | null
    criticalIssuesCount?: number
    highIssuesCount?: number
    mediumIssuesCount?: number
    lowIssuesCount?: number
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutAuditsInput
    website: WebsiteCreateNestedOneWithoutAuditsInput
    seoIssues?: SEOIssueCreateNestedManyWithoutAuditInput
    brokenLinks?: BrokenLinkCreateNestedManyWithoutAuditInput
    performanceResults?: PerformanceResultCreateNestedManyWithoutAuditInput
    technicalSeoResults?: TechnicalSEOResultCreateNestedManyWithoutAuditInput
    accessibilityIssues?: AccessibilityIssueCreateNestedManyWithoutAuditInput
    auditHistory?: AuditHistoryCreateNestedOneWithoutAuditInput
    report?: ReportCreateNestedOneWithoutAuditInput
  }

  export type AuditUncheckedCreateWithoutCrawledPagesInput = {
    id?: string
    userId: string
    websiteId: string
    targetUrl: string
    status?: $Enums.AuditStatus
    progress?: number
    currentStage?: string
    errorMessage?: string | null
    maxPages?: number
    maxDepth?: number
    pagesDiscovered?: number
    pagesCrawled?: number
    crawlDurationMs?: number | null
    overallScore?: number | null
    seoScore?: number | null
    performanceScore?: number | null
    technicalSeoScore?: number | null
    accessibilityScore?: number | null
    linkHealthScore?: number | null
    criticalIssuesCount?: number
    highIssuesCount?: number
    mediumIssuesCount?: number
    lowIssuesCount?: number
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    seoIssues?: SEOIssueUncheckedCreateNestedManyWithoutAuditInput
    brokenLinks?: BrokenLinkUncheckedCreateNestedManyWithoutAuditInput
    performanceResults?: PerformanceResultUncheckedCreateNestedManyWithoutAuditInput
    technicalSeoResults?: TechnicalSEOResultUncheckedCreateNestedManyWithoutAuditInput
    accessibilityIssues?: AccessibilityIssueUncheckedCreateNestedManyWithoutAuditInput
    auditHistory?: AuditHistoryUncheckedCreateNestedOneWithoutAuditInput
    report?: ReportUncheckedCreateNestedOneWithoutAuditInput
  }

  export type AuditCreateOrConnectWithoutCrawledPagesInput = {
    where: AuditWhereUniqueInput
    create: XOR<AuditCreateWithoutCrawledPagesInput, AuditUncheckedCreateWithoutCrawledPagesInput>
  }

  export type SEOIssueCreateWithoutCrawledPageInput = {
    id?: string
    category: string
    code: string
    title: string
    description: string
    affectedUrl: string
    severity: $Enums.IssueSeverity
    explanation: string
    recommendation: string
    isInconclusive?: boolean
    createdAt?: Date | string
    audit: AuditCreateNestedOneWithoutSeoIssuesInput
  }

  export type SEOIssueUncheckedCreateWithoutCrawledPageInput = {
    id?: string
    auditId: string
    category: string
    code: string
    title: string
    description: string
    affectedUrl: string
    severity: $Enums.IssueSeverity
    explanation: string
    recommendation: string
    isInconclusive?: boolean
    createdAt?: Date | string
  }

  export type SEOIssueCreateOrConnectWithoutCrawledPageInput = {
    where: SEOIssueWhereUniqueInput
    create: XOR<SEOIssueCreateWithoutCrawledPageInput, SEOIssueUncheckedCreateWithoutCrawledPageInput>
  }

  export type SEOIssueCreateManyCrawledPageInputEnvelope = {
    data: SEOIssueCreateManyCrawledPageInput | SEOIssueCreateManyCrawledPageInput[]
    skipDuplicates?: boolean
  }

  export type AuditUpsertWithoutCrawledPagesInput = {
    update: XOR<AuditUpdateWithoutCrawledPagesInput, AuditUncheckedUpdateWithoutCrawledPagesInput>
    create: XOR<AuditCreateWithoutCrawledPagesInput, AuditUncheckedCreateWithoutCrawledPagesInput>
    where?: AuditWhereInput
  }

  export type AuditUpdateToOneWithWhereWithoutCrawledPagesInput = {
    where?: AuditWhereInput
    data: XOR<AuditUpdateWithoutCrawledPagesInput, AuditUncheckedUpdateWithoutCrawledPagesInput>
  }

  export type AuditUpdateWithoutCrawledPagesInput = {
    id?: StringFieldUpdateOperationsInput | string
    targetUrl?: StringFieldUpdateOperationsInput | string
    status?: EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus
    progress?: IntFieldUpdateOperationsInput | number
    currentStage?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    maxPages?: IntFieldUpdateOperationsInput | number
    maxDepth?: IntFieldUpdateOperationsInput | number
    pagesDiscovered?: IntFieldUpdateOperationsInput | number
    pagesCrawled?: IntFieldUpdateOperationsInput | number
    crawlDurationMs?: NullableIntFieldUpdateOperationsInput | number | null
    overallScore?: NullableFloatFieldUpdateOperationsInput | number | null
    seoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    performanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    technicalSeoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    accessibilityScore?: NullableFloatFieldUpdateOperationsInput | number | null
    linkHealthScore?: NullableFloatFieldUpdateOperationsInput | number | null
    criticalIssuesCount?: IntFieldUpdateOperationsInput | number
    highIssuesCount?: IntFieldUpdateOperationsInput | number
    mediumIssuesCount?: IntFieldUpdateOperationsInput | number
    lowIssuesCount?: IntFieldUpdateOperationsInput | number
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutAuditsNestedInput
    website?: WebsiteUpdateOneRequiredWithoutAuditsNestedInput
    seoIssues?: SEOIssueUpdateManyWithoutAuditNestedInput
    brokenLinks?: BrokenLinkUpdateManyWithoutAuditNestedInput
    performanceResults?: PerformanceResultUpdateManyWithoutAuditNestedInput
    technicalSeoResults?: TechnicalSEOResultUpdateManyWithoutAuditNestedInput
    accessibilityIssues?: AccessibilityIssueUpdateManyWithoutAuditNestedInput
    auditHistory?: AuditHistoryUpdateOneWithoutAuditNestedInput
    report?: ReportUpdateOneWithoutAuditNestedInput
  }

  export type AuditUncheckedUpdateWithoutCrawledPagesInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    websiteId?: StringFieldUpdateOperationsInput | string
    targetUrl?: StringFieldUpdateOperationsInput | string
    status?: EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus
    progress?: IntFieldUpdateOperationsInput | number
    currentStage?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    maxPages?: IntFieldUpdateOperationsInput | number
    maxDepth?: IntFieldUpdateOperationsInput | number
    pagesDiscovered?: IntFieldUpdateOperationsInput | number
    pagesCrawled?: IntFieldUpdateOperationsInput | number
    crawlDurationMs?: NullableIntFieldUpdateOperationsInput | number | null
    overallScore?: NullableFloatFieldUpdateOperationsInput | number | null
    seoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    performanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    technicalSeoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    accessibilityScore?: NullableFloatFieldUpdateOperationsInput | number | null
    linkHealthScore?: NullableFloatFieldUpdateOperationsInput | number | null
    criticalIssuesCount?: IntFieldUpdateOperationsInput | number
    highIssuesCount?: IntFieldUpdateOperationsInput | number
    mediumIssuesCount?: IntFieldUpdateOperationsInput | number
    lowIssuesCount?: IntFieldUpdateOperationsInput | number
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    seoIssues?: SEOIssueUncheckedUpdateManyWithoutAuditNestedInput
    brokenLinks?: BrokenLinkUncheckedUpdateManyWithoutAuditNestedInput
    performanceResults?: PerformanceResultUncheckedUpdateManyWithoutAuditNestedInput
    technicalSeoResults?: TechnicalSEOResultUncheckedUpdateManyWithoutAuditNestedInput
    accessibilityIssues?: AccessibilityIssueUncheckedUpdateManyWithoutAuditNestedInput
    auditHistory?: AuditHistoryUncheckedUpdateOneWithoutAuditNestedInput
    report?: ReportUncheckedUpdateOneWithoutAuditNestedInput
  }

  export type SEOIssueUpsertWithWhereUniqueWithoutCrawledPageInput = {
    where: SEOIssueWhereUniqueInput
    update: XOR<SEOIssueUpdateWithoutCrawledPageInput, SEOIssueUncheckedUpdateWithoutCrawledPageInput>
    create: XOR<SEOIssueCreateWithoutCrawledPageInput, SEOIssueUncheckedCreateWithoutCrawledPageInput>
  }

  export type SEOIssueUpdateWithWhereUniqueWithoutCrawledPageInput = {
    where: SEOIssueWhereUniqueInput
    data: XOR<SEOIssueUpdateWithoutCrawledPageInput, SEOIssueUncheckedUpdateWithoutCrawledPageInput>
  }

  export type SEOIssueUpdateManyWithWhereWithoutCrawledPageInput = {
    where: SEOIssueScalarWhereInput
    data: XOR<SEOIssueUpdateManyMutationInput, SEOIssueUncheckedUpdateManyWithoutCrawledPageInput>
  }

  export type AuditCreateWithoutSeoIssuesInput = {
    id?: string
    targetUrl: string
    status?: $Enums.AuditStatus
    progress?: number
    currentStage?: string
    errorMessage?: string | null
    maxPages?: number
    maxDepth?: number
    pagesDiscovered?: number
    pagesCrawled?: number
    crawlDurationMs?: number | null
    overallScore?: number | null
    seoScore?: number | null
    performanceScore?: number | null
    technicalSeoScore?: number | null
    accessibilityScore?: number | null
    linkHealthScore?: number | null
    criticalIssuesCount?: number
    highIssuesCount?: number
    mediumIssuesCount?: number
    lowIssuesCount?: number
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutAuditsInput
    website: WebsiteCreateNestedOneWithoutAuditsInput
    crawledPages?: CrawledPageCreateNestedManyWithoutAuditInput
    brokenLinks?: BrokenLinkCreateNestedManyWithoutAuditInput
    performanceResults?: PerformanceResultCreateNestedManyWithoutAuditInput
    technicalSeoResults?: TechnicalSEOResultCreateNestedManyWithoutAuditInput
    accessibilityIssues?: AccessibilityIssueCreateNestedManyWithoutAuditInput
    auditHistory?: AuditHistoryCreateNestedOneWithoutAuditInput
    report?: ReportCreateNestedOneWithoutAuditInput
  }

  export type AuditUncheckedCreateWithoutSeoIssuesInput = {
    id?: string
    userId: string
    websiteId: string
    targetUrl: string
    status?: $Enums.AuditStatus
    progress?: number
    currentStage?: string
    errorMessage?: string | null
    maxPages?: number
    maxDepth?: number
    pagesDiscovered?: number
    pagesCrawled?: number
    crawlDurationMs?: number | null
    overallScore?: number | null
    seoScore?: number | null
    performanceScore?: number | null
    technicalSeoScore?: number | null
    accessibilityScore?: number | null
    linkHealthScore?: number | null
    criticalIssuesCount?: number
    highIssuesCount?: number
    mediumIssuesCount?: number
    lowIssuesCount?: number
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    crawledPages?: CrawledPageUncheckedCreateNestedManyWithoutAuditInput
    brokenLinks?: BrokenLinkUncheckedCreateNestedManyWithoutAuditInput
    performanceResults?: PerformanceResultUncheckedCreateNestedManyWithoutAuditInput
    technicalSeoResults?: TechnicalSEOResultUncheckedCreateNestedManyWithoutAuditInput
    accessibilityIssues?: AccessibilityIssueUncheckedCreateNestedManyWithoutAuditInput
    auditHistory?: AuditHistoryUncheckedCreateNestedOneWithoutAuditInput
    report?: ReportUncheckedCreateNestedOneWithoutAuditInput
  }

  export type AuditCreateOrConnectWithoutSeoIssuesInput = {
    where: AuditWhereUniqueInput
    create: XOR<AuditCreateWithoutSeoIssuesInput, AuditUncheckedCreateWithoutSeoIssuesInput>
  }

  export type CrawledPageCreateWithoutSeoIssuesInput = {
    id?: string
    url: string
    normalizedUrl: string
    depth?: number
    statusCode?: number | null
    redirectChain?: NullableJsonNullValueInput | InputJsonValue
    contentType?: string | null
    responseTimeMs?: number | null
    pageSizeBytes?: number | null
    title?: string | null
    metaDescription?: string | null
    canonicalUrl?: string | null
    robotsMeta?: string | null
    xRobotsTag?: string | null
    h1Tags?: CrawledPageCreateh1TagsInput | string[]
    h2Count?: number
    wordCount?: number
    imagesTotal?: number
    imagesMissingAlt?: number
    internalLinks?: number
    externalLinks?: number
    hasViewport?: boolean
    hasLangAttr?: boolean
    jsonLdValid?: boolean | null
    createdAt?: Date | string
    audit: AuditCreateNestedOneWithoutCrawledPagesInput
  }

  export type CrawledPageUncheckedCreateWithoutSeoIssuesInput = {
    id?: string
    auditId: string
    url: string
    normalizedUrl: string
    depth?: number
    statusCode?: number | null
    redirectChain?: NullableJsonNullValueInput | InputJsonValue
    contentType?: string | null
    responseTimeMs?: number | null
    pageSizeBytes?: number | null
    title?: string | null
    metaDescription?: string | null
    canonicalUrl?: string | null
    robotsMeta?: string | null
    xRobotsTag?: string | null
    h1Tags?: CrawledPageCreateh1TagsInput | string[]
    h2Count?: number
    wordCount?: number
    imagesTotal?: number
    imagesMissingAlt?: number
    internalLinks?: number
    externalLinks?: number
    hasViewport?: boolean
    hasLangAttr?: boolean
    jsonLdValid?: boolean | null
    createdAt?: Date | string
  }

  export type CrawledPageCreateOrConnectWithoutSeoIssuesInput = {
    where: CrawledPageWhereUniqueInput
    create: XOR<CrawledPageCreateWithoutSeoIssuesInput, CrawledPageUncheckedCreateWithoutSeoIssuesInput>
  }

  export type AuditUpsertWithoutSeoIssuesInput = {
    update: XOR<AuditUpdateWithoutSeoIssuesInput, AuditUncheckedUpdateWithoutSeoIssuesInput>
    create: XOR<AuditCreateWithoutSeoIssuesInput, AuditUncheckedCreateWithoutSeoIssuesInput>
    where?: AuditWhereInput
  }

  export type AuditUpdateToOneWithWhereWithoutSeoIssuesInput = {
    where?: AuditWhereInput
    data: XOR<AuditUpdateWithoutSeoIssuesInput, AuditUncheckedUpdateWithoutSeoIssuesInput>
  }

  export type AuditUpdateWithoutSeoIssuesInput = {
    id?: StringFieldUpdateOperationsInput | string
    targetUrl?: StringFieldUpdateOperationsInput | string
    status?: EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus
    progress?: IntFieldUpdateOperationsInput | number
    currentStage?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    maxPages?: IntFieldUpdateOperationsInput | number
    maxDepth?: IntFieldUpdateOperationsInput | number
    pagesDiscovered?: IntFieldUpdateOperationsInput | number
    pagesCrawled?: IntFieldUpdateOperationsInput | number
    crawlDurationMs?: NullableIntFieldUpdateOperationsInput | number | null
    overallScore?: NullableFloatFieldUpdateOperationsInput | number | null
    seoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    performanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    technicalSeoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    accessibilityScore?: NullableFloatFieldUpdateOperationsInput | number | null
    linkHealthScore?: NullableFloatFieldUpdateOperationsInput | number | null
    criticalIssuesCount?: IntFieldUpdateOperationsInput | number
    highIssuesCount?: IntFieldUpdateOperationsInput | number
    mediumIssuesCount?: IntFieldUpdateOperationsInput | number
    lowIssuesCount?: IntFieldUpdateOperationsInput | number
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutAuditsNestedInput
    website?: WebsiteUpdateOneRequiredWithoutAuditsNestedInput
    crawledPages?: CrawledPageUpdateManyWithoutAuditNestedInput
    brokenLinks?: BrokenLinkUpdateManyWithoutAuditNestedInput
    performanceResults?: PerformanceResultUpdateManyWithoutAuditNestedInput
    technicalSeoResults?: TechnicalSEOResultUpdateManyWithoutAuditNestedInput
    accessibilityIssues?: AccessibilityIssueUpdateManyWithoutAuditNestedInput
    auditHistory?: AuditHistoryUpdateOneWithoutAuditNestedInput
    report?: ReportUpdateOneWithoutAuditNestedInput
  }

  export type AuditUncheckedUpdateWithoutSeoIssuesInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    websiteId?: StringFieldUpdateOperationsInput | string
    targetUrl?: StringFieldUpdateOperationsInput | string
    status?: EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus
    progress?: IntFieldUpdateOperationsInput | number
    currentStage?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    maxPages?: IntFieldUpdateOperationsInput | number
    maxDepth?: IntFieldUpdateOperationsInput | number
    pagesDiscovered?: IntFieldUpdateOperationsInput | number
    pagesCrawled?: IntFieldUpdateOperationsInput | number
    crawlDurationMs?: NullableIntFieldUpdateOperationsInput | number | null
    overallScore?: NullableFloatFieldUpdateOperationsInput | number | null
    seoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    performanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    technicalSeoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    accessibilityScore?: NullableFloatFieldUpdateOperationsInput | number | null
    linkHealthScore?: NullableFloatFieldUpdateOperationsInput | number | null
    criticalIssuesCount?: IntFieldUpdateOperationsInput | number
    highIssuesCount?: IntFieldUpdateOperationsInput | number
    mediumIssuesCount?: IntFieldUpdateOperationsInput | number
    lowIssuesCount?: IntFieldUpdateOperationsInput | number
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    crawledPages?: CrawledPageUncheckedUpdateManyWithoutAuditNestedInput
    brokenLinks?: BrokenLinkUncheckedUpdateManyWithoutAuditNestedInput
    performanceResults?: PerformanceResultUncheckedUpdateManyWithoutAuditNestedInput
    technicalSeoResults?: TechnicalSEOResultUncheckedUpdateManyWithoutAuditNestedInput
    accessibilityIssues?: AccessibilityIssueUncheckedUpdateManyWithoutAuditNestedInput
    auditHistory?: AuditHistoryUncheckedUpdateOneWithoutAuditNestedInput
    report?: ReportUncheckedUpdateOneWithoutAuditNestedInput
  }

  export type CrawledPageUpsertWithoutSeoIssuesInput = {
    update: XOR<CrawledPageUpdateWithoutSeoIssuesInput, CrawledPageUncheckedUpdateWithoutSeoIssuesInput>
    create: XOR<CrawledPageCreateWithoutSeoIssuesInput, CrawledPageUncheckedCreateWithoutSeoIssuesInput>
    where?: CrawledPageWhereInput
  }

  export type CrawledPageUpdateToOneWithWhereWithoutSeoIssuesInput = {
    where?: CrawledPageWhereInput
    data: XOR<CrawledPageUpdateWithoutSeoIssuesInput, CrawledPageUncheckedUpdateWithoutSeoIssuesInput>
  }

  export type CrawledPageUpdateWithoutSeoIssuesInput = {
    id?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    normalizedUrl?: StringFieldUpdateOperationsInput | string
    depth?: IntFieldUpdateOperationsInput | number
    statusCode?: NullableIntFieldUpdateOperationsInput | number | null
    redirectChain?: NullableJsonNullValueInput | InputJsonValue
    contentType?: NullableStringFieldUpdateOperationsInput | string | null
    responseTimeMs?: NullableIntFieldUpdateOperationsInput | number | null
    pageSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    title?: NullableStringFieldUpdateOperationsInput | string | null
    metaDescription?: NullableStringFieldUpdateOperationsInput | string | null
    canonicalUrl?: NullableStringFieldUpdateOperationsInput | string | null
    robotsMeta?: NullableStringFieldUpdateOperationsInput | string | null
    xRobotsTag?: NullableStringFieldUpdateOperationsInput | string | null
    h1Tags?: CrawledPageUpdateh1TagsInput | string[]
    h2Count?: IntFieldUpdateOperationsInput | number
    wordCount?: IntFieldUpdateOperationsInput | number
    imagesTotal?: IntFieldUpdateOperationsInput | number
    imagesMissingAlt?: IntFieldUpdateOperationsInput | number
    internalLinks?: IntFieldUpdateOperationsInput | number
    externalLinks?: IntFieldUpdateOperationsInput | number
    hasViewport?: BoolFieldUpdateOperationsInput | boolean
    hasLangAttr?: BoolFieldUpdateOperationsInput | boolean
    jsonLdValid?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    audit?: AuditUpdateOneRequiredWithoutCrawledPagesNestedInput
  }

  export type CrawledPageUncheckedUpdateWithoutSeoIssuesInput = {
    id?: StringFieldUpdateOperationsInput | string
    auditId?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    normalizedUrl?: StringFieldUpdateOperationsInput | string
    depth?: IntFieldUpdateOperationsInput | number
    statusCode?: NullableIntFieldUpdateOperationsInput | number | null
    redirectChain?: NullableJsonNullValueInput | InputJsonValue
    contentType?: NullableStringFieldUpdateOperationsInput | string | null
    responseTimeMs?: NullableIntFieldUpdateOperationsInput | number | null
    pageSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    title?: NullableStringFieldUpdateOperationsInput | string | null
    metaDescription?: NullableStringFieldUpdateOperationsInput | string | null
    canonicalUrl?: NullableStringFieldUpdateOperationsInput | string | null
    robotsMeta?: NullableStringFieldUpdateOperationsInput | string | null
    xRobotsTag?: NullableStringFieldUpdateOperationsInput | string | null
    h1Tags?: CrawledPageUpdateh1TagsInput | string[]
    h2Count?: IntFieldUpdateOperationsInput | number
    wordCount?: IntFieldUpdateOperationsInput | number
    imagesTotal?: IntFieldUpdateOperationsInput | number
    imagesMissingAlt?: IntFieldUpdateOperationsInput | number
    internalLinks?: IntFieldUpdateOperationsInput | number
    externalLinks?: IntFieldUpdateOperationsInput | number
    hasViewport?: BoolFieldUpdateOperationsInput | boolean
    hasLangAttr?: BoolFieldUpdateOperationsInput | boolean
    jsonLdValid?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditCreateWithoutBrokenLinksInput = {
    id?: string
    targetUrl: string
    status?: $Enums.AuditStatus
    progress?: number
    currentStage?: string
    errorMessage?: string | null
    maxPages?: number
    maxDepth?: number
    pagesDiscovered?: number
    pagesCrawled?: number
    crawlDurationMs?: number | null
    overallScore?: number | null
    seoScore?: number | null
    performanceScore?: number | null
    technicalSeoScore?: number | null
    accessibilityScore?: number | null
    linkHealthScore?: number | null
    criticalIssuesCount?: number
    highIssuesCount?: number
    mediumIssuesCount?: number
    lowIssuesCount?: number
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutAuditsInput
    website: WebsiteCreateNestedOneWithoutAuditsInput
    crawledPages?: CrawledPageCreateNestedManyWithoutAuditInput
    seoIssues?: SEOIssueCreateNestedManyWithoutAuditInput
    performanceResults?: PerformanceResultCreateNestedManyWithoutAuditInput
    technicalSeoResults?: TechnicalSEOResultCreateNestedManyWithoutAuditInput
    accessibilityIssues?: AccessibilityIssueCreateNestedManyWithoutAuditInput
    auditHistory?: AuditHistoryCreateNestedOneWithoutAuditInput
    report?: ReportCreateNestedOneWithoutAuditInput
  }

  export type AuditUncheckedCreateWithoutBrokenLinksInput = {
    id?: string
    userId: string
    websiteId: string
    targetUrl: string
    status?: $Enums.AuditStatus
    progress?: number
    currentStage?: string
    errorMessage?: string | null
    maxPages?: number
    maxDepth?: number
    pagesDiscovered?: number
    pagesCrawled?: number
    crawlDurationMs?: number | null
    overallScore?: number | null
    seoScore?: number | null
    performanceScore?: number | null
    technicalSeoScore?: number | null
    accessibilityScore?: number | null
    linkHealthScore?: number | null
    criticalIssuesCount?: number
    highIssuesCount?: number
    mediumIssuesCount?: number
    lowIssuesCount?: number
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    crawledPages?: CrawledPageUncheckedCreateNestedManyWithoutAuditInput
    seoIssues?: SEOIssueUncheckedCreateNestedManyWithoutAuditInput
    performanceResults?: PerformanceResultUncheckedCreateNestedManyWithoutAuditInput
    technicalSeoResults?: TechnicalSEOResultUncheckedCreateNestedManyWithoutAuditInput
    accessibilityIssues?: AccessibilityIssueUncheckedCreateNestedManyWithoutAuditInput
    auditHistory?: AuditHistoryUncheckedCreateNestedOneWithoutAuditInput
    report?: ReportUncheckedCreateNestedOneWithoutAuditInput
  }

  export type AuditCreateOrConnectWithoutBrokenLinksInput = {
    where: AuditWhereUniqueInput
    create: XOR<AuditCreateWithoutBrokenLinksInput, AuditUncheckedCreateWithoutBrokenLinksInput>
  }

  export type AuditUpsertWithoutBrokenLinksInput = {
    update: XOR<AuditUpdateWithoutBrokenLinksInput, AuditUncheckedUpdateWithoutBrokenLinksInput>
    create: XOR<AuditCreateWithoutBrokenLinksInput, AuditUncheckedCreateWithoutBrokenLinksInput>
    where?: AuditWhereInput
  }

  export type AuditUpdateToOneWithWhereWithoutBrokenLinksInput = {
    where?: AuditWhereInput
    data: XOR<AuditUpdateWithoutBrokenLinksInput, AuditUncheckedUpdateWithoutBrokenLinksInput>
  }

  export type AuditUpdateWithoutBrokenLinksInput = {
    id?: StringFieldUpdateOperationsInput | string
    targetUrl?: StringFieldUpdateOperationsInput | string
    status?: EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus
    progress?: IntFieldUpdateOperationsInput | number
    currentStage?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    maxPages?: IntFieldUpdateOperationsInput | number
    maxDepth?: IntFieldUpdateOperationsInput | number
    pagesDiscovered?: IntFieldUpdateOperationsInput | number
    pagesCrawled?: IntFieldUpdateOperationsInput | number
    crawlDurationMs?: NullableIntFieldUpdateOperationsInput | number | null
    overallScore?: NullableFloatFieldUpdateOperationsInput | number | null
    seoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    performanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    technicalSeoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    accessibilityScore?: NullableFloatFieldUpdateOperationsInput | number | null
    linkHealthScore?: NullableFloatFieldUpdateOperationsInput | number | null
    criticalIssuesCount?: IntFieldUpdateOperationsInput | number
    highIssuesCount?: IntFieldUpdateOperationsInput | number
    mediumIssuesCount?: IntFieldUpdateOperationsInput | number
    lowIssuesCount?: IntFieldUpdateOperationsInput | number
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutAuditsNestedInput
    website?: WebsiteUpdateOneRequiredWithoutAuditsNestedInput
    crawledPages?: CrawledPageUpdateManyWithoutAuditNestedInput
    seoIssues?: SEOIssueUpdateManyWithoutAuditNestedInput
    performanceResults?: PerformanceResultUpdateManyWithoutAuditNestedInput
    technicalSeoResults?: TechnicalSEOResultUpdateManyWithoutAuditNestedInput
    accessibilityIssues?: AccessibilityIssueUpdateManyWithoutAuditNestedInput
    auditHistory?: AuditHistoryUpdateOneWithoutAuditNestedInput
    report?: ReportUpdateOneWithoutAuditNestedInput
  }

  export type AuditUncheckedUpdateWithoutBrokenLinksInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    websiteId?: StringFieldUpdateOperationsInput | string
    targetUrl?: StringFieldUpdateOperationsInput | string
    status?: EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus
    progress?: IntFieldUpdateOperationsInput | number
    currentStage?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    maxPages?: IntFieldUpdateOperationsInput | number
    maxDepth?: IntFieldUpdateOperationsInput | number
    pagesDiscovered?: IntFieldUpdateOperationsInput | number
    pagesCrawled?: IntFieldUpdateOperationsInput | number
    crawlDurationMs?: NullableIntFieldUpdateOperationsInput | number | null
    overallScore?: NullableFloatFieldUpdateOperationsInput | number | null
    seoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    performanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    technicalSeoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    accessibilityScore?: NullableFloatFieldUpdateOperationsInput | number | null
    linkHealthScore?: NullableFloatFieldUpdateOperationsInput | number | null
    criticalIssuesCount?: IntFieldUpdateOperationsInput | number
    highIssuesCount?: IntFieldUpdateOperationsInput | number
    mediumIssuesCount?: IntFieldUpdateOperationsInput | number
    lowIssuesCount?: IntFieldUpdateOperationsInput | number
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    crawledPages?: CrawledPageUncheckedUpdateManyWithoutAuditNestedInput
    seoIssues?: SEOIssueUncheckedUpdateManyWithoutAuditNestedInput
    performanceResults?: PerformanceResultUncheckedUpdateManyWithoutAuditNestedInput
    technicalSeoResults?: TechnicalSEOResultUncheckedUpdateManyWithoutAuditNestedInput
    accessibilityIssues?: AccessibilityIssueUncheckedUpdateManyWithoutAuditNestedInput
    auditHistory?: AuditHistoryUncheckedUpdateOneWithoutAuditNestedInput
    report?: ReportUncheckedUpdateOneWithoutAuditNestedInput
  }

  export type AuditCreateWithoutPerformanceResultsInput = {
    id?: string
    targetUrl: string
    status?: $Enums.AuditStatus
    progress?: number
    currentStage?: string
    errorMessage?: string | null
    maxPages?: number
    maxDepth?: number
    pagesDiscovered?: number
    pagesCrawled?: number
    crawlDurationMs?: number | null
    overallScore?: number | null
    seoScore?: number | null
    performanceScore?: number | null
    technicalSeoScore?: number | null
    accessibilityScore?: number | null
    linkHealthScore?: number | null
    criticalIssuesCount?: number
    highIssuesCount?: number
    mediumIssuesCount?: number
    lowIssuesCount?: number
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutAuditsInput
    website: WebsiteCreateNestedOneWithoutAuditsInput
    crawledPages?: CrawledPageCreateNestedManyWithoutAuditInput
    seoIssues?: SEOIssueCreateNestedManyWithoutAuditInput
    brokenLinks?: BrokenLinkCreateNestedManyWithoutAuditInput
    technicalSeoResults?: TechnicalSEOResultCreateNestedManyWithoutAuditInput
    accessibilityIssues?: AccessibilityIssueCreateNestedManyWithoutAuditInput
    auditHistory?: AuditHistoryCreateNestedOneWithoutAuditInput
    report?: ReportCreateNestedOneWithoutAuditInput
  }

  export type AuditUncheckedCreateWithoutPerformanceResultsInput = {
    id?: string
    userId: string
    websiteId: string
    targetUrl: string
    status?: $Enums.AuditStatus
    progress?: number
    currentStage?: string
    errorMessage?: string | null
    maxPages?: number
    maxDepth?: number
    pagesDiscovered?: number
    pagesCrawled?: number
    crawlDurationMs?: number | null
    overallScore?: number | null
    seoScore?: number | null
    performanceScore?: number | null
    technicalSeoScore?: number | null
    accessibilityScore?: number | null
    linkHealthScore?: number | null
    criticalIssuesCount?: number
    highIssuesCount?: number
    mediumIssuesCount?: number
    lowIssuesCount?: number
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    crawledPages?: CrawledPageUncheckedCreateNestedManyWithoutAuditInput
    seoIssues?: SEOIssueUncheckedCreateNestedManyWithoutAuditInput
    brokenLinks?: BrokenLinkUncheckedCreateNestedManyWithoutAuditInput
    technicalSeoResults?: TechnicalSEOResultUncheckedCreateNestedManyWithoutAuditInput
    accessibilityIssues?: AccessibilityIssueUncheckedCreateNestedManyWithoutAuditInput
    auditHistory?: AuditHistoryUncheckedCreateNestedOneWithoutAuditInput
    report?: ReportUncheckedCreateNestedOneWithoutAuditInput
  }

  export type AuditCreateOrConnectWithoutPerformanceResultsInput = {
    where: AuditWhereUniqueInput
    create: XOR<AuditCreateWithoutPerformanceResultsInput, AuditUncheckedCreateWithoutPerformanceResultsInput>
  }

  export type AuditUpsertWithoutPerformanceResultsInput = {
    update: XOR<AuditUpdateWithoutPerformanceResultsInput, AuditUncheckedUpdateWithoutPerformanceResultsInput>
    create: XOR<AuditCreateWithoutPerformanceResultsInput, AuditUncheckedCreateWithoutPerformanceResultsInput>
    where?: AuditWhereInput
  }

  export type AuditUpdateToOneWithWhereWithoutPerformanceResultsInput = {
    where?: AuditWhereInput
    data: XOR<AuditUpdateWithoutPerformanceResultsInput, AuditUncheckedUpdateWithoutPerformanceResultsInput>
  }

  export type AuditUpdateWithoutPerformanceResultsInput = {
    id?: StringFieldUpdateOperationsInput | string
    targetUrl?: StringFieldUpdateOperationsInput | string
    status?: EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus
    progress?: IntFieldUpdateOperationsInput | number
    currentStage?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    maxPages?: IntFieldUpdateOperationsInput | number
    maxDepth?: IntFieldUpdateOperationsInput | number
    pagesDiscovered?: IntFieldUpdateOperationsInput | number
    pagesCrawled?: IntFieldUpdateOperationsInput | number
    crawlDurationMs?: NullableIntFieldUpdateOperationsInput | number | null
    overallScore?: NullableFloatFieldUpdateOperationsInput | number | null
    seoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    performanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    technicalSeoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    accessibilityScore?: NullableFloatFieldUpdateOperationsInput | number | null
    linkHealthScore?: NullableFloatFieldUpdateOperationsInput | number | null
    criticalIssuesCount?: IntFieldUpdateOperationsInput | number
    highIssuesCount?: IntFieldUpdateOperationsInput | number
    mediumIssuesCount?: IntFieldUpdateOperationsInput | number
    lowIssuesCount?: IntFieldUpdateOperationsInput | number
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutAuditsNestedInput
    website?: WebsiteUpdateOneRequiredWithoutAuditsNestedInput
    crawledPages?: CrawledPageUpdateManyWithoutAuditNestedInput
    seoIssues?: SEOIssueUpdateManyWithoutAuditNestedInput
    brokenLinks?: BrokenLinkUpdateManyWithoutAuditNestedInput
    technicalSeoResults?: TechnicalSEOResultUpdateManyWithoutAuditNestedInput
    accessibilityIssues?: AccessibilityIssueUpdateManyWithoutAuditNestedInput
    auditHistory?: AuditHistoryUpdateOneWithoutAuditNestedInput
    report?: ReportUpdateOneWithoutAuditNestedInput
  }

  export type AuditUncheckedUpdateWithoutPerformanceResultsInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    websiteId?: StringFieldUpdateOperationsInput | string
    targetUrl?: StringFieldUpdateOperationsInput | string
    status?: EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus
    progress?: IntFieldUpdateOperationsInput | number
    currentStage?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    maxPages?: IntFieldUpdateOperationsInput | number
    maxDepth?: IntFieldUpdateOperationsInput | number
    pagesDiscovered?: IntFieldUpdateOperationsInput | number
    pagesCrawled?: IntFieldUpdateOperationsInput | number
    crawlDurationMs?: NullableIntFieldUpdateOperationsInput | number | null
    overallScore?: NullableFloatFieldUpdateOperationsInput | number | null
    seoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    performanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    technicalSeoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    accessibilityScore?: NullableFloatFieldUpdateOperationsInput | number | null
    linkHealthScore?: NullableFloatFieldUpdateOperationsInput | number | null
    criticalIssuesCount?: IntFieldUpdateOperationsInput | number
    highIssuesCount?: IntFieldUpdateOperationsInput | number
    mediumIssuesCount?: IntFieldUpdateOperationsInput | number
    lowIssuesCount?: IntFieldUpdateOperationsInput | number
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    crawledPages?: CrawledPageUncheckedUpdateManyWithoutAuditNestedInput
    seoIssues?: SEOIssueUncheckedUpdateManyWithoutAuditNestedInput
    brokenLinks?: BrokenLinkUncheckedUpdateManyWithoutAuditNestedInput
    technicalSeoResults?: TechnicalSEOResultUncheckedUpdateManyWithoutAuditNestedInput
    accessibilityIssues?: AccessibilityIssueUncheckedUpdateManyWithoutAuditNestedInput
    auditHistory?: AuditHistoryUncheckedUpdateOneWithoutAuditNestedInput
    report?: ReportUncheckedUpdateOneWithoutAuditNestedInput
  }

  export type AuditCreateWithoutTechnicalSeoResultsInput = {
    id?: string
    targetUrl: string
    status?: $Enums.AuditStatus
    progress?: number
    currentStage?: string
    errorMessage?: string | null
    maxPages?: number
    maxDepth?: number
    pagesDiscovered?: number
    pagesCrawled?: number
    crawlDurationMs?: number | null
    overallScore?: number | null
    seoScore?: number | null
    performanceScore?: number | null
    technicalSeoScore?: number | null
    accessibilityScore?: number | null
    linkHealthScore?: number | null
    criticalIssuesCount?: number
    highIssuesCount?: number
    mediumIssuesCount?: number
    lowIssuesCount?: number
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutAuditsInput
    website: WebsiteCreateNestedOneWithoutAuditsInput
    crawledPages?: CrawledPageCreateNestedManyWithoutAuditInput
    seoIssues?: SEOIssueCreateNestedManyWithoutAuditInput
    brokenLinks?: BrokenLinkCreateNestedManyWithoutAuditInput
    performanceResults?: PerformanceResultCreateNestedManyWithoutAuditInput
    accessibilityIssues?: AccessibilityIssueCreateNestedManyWithoutAuditInput
    auditHistory?: AuditHistoryCreateNestedOneWithoutAuditInput
    report?: ReportCreateNestedOneWithoutAuditInput
  }

  export type AuditUncheckedCreateWithoutTechnicalSeoResultsInput = {
    id?: string
    userId: string
    websiteId: string
    targetUrl: string
    status?: $Enums.AuditStatus
    progress?: number
    currentStage?: string
    errorMessage?: string | null
    maxPages?: number
    maxDepth?: number
    pagesDiscovered?: number
    pagesCrawled?: number
    crawlDurationMs?: number | null
    overallScore?: number | null
    seoScore?: number | null
    performanceScore?: number | null
    technicalSeoScore?: number | null
    accessibilityScore?: number | null
    linkHealthScore?: number | null
    criticalIssuesCount?: number
    highIssuesCount?: number
    mediumIssuesCount?: number
    lowIssuesCount?: number
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    crawledPages?: CrawledPageUncheckedCreateNestedManyWithoutAuditInput
    seoIssues?: SEOIssueUncheckedCreateNestedManyWithoutAuditInput
    brokenLinks?: BrokenLinkUncheckedCreateNestedManyWithoutAuditInput
    performanceResults?: PerformanceResultUncheckedCreateNestedManyWithoutAuditInput
    accessibilityIssues?: AccessibilityIssueUncheckedCreateNestedManyWithoutAuditInput
    auditHistory?: AuditHistoryUncheckedCreateNestedOneWithoutAuditInput
    report?: ReportUncheckedCreateNestedOneWithoutAuditInput
  }

  export type AuditCreateOrConnectWithoutTechnicalSeoResultsInput = {
    where: AuditWhereUniqueInput
    create: XOR<AuditCreateWithoutTechnicalSeoResultsInput, AuditUncheckedCreateWithoutTechnicalSeoResultsInput>
  }

  export type AuditUpsertWithoutTechnicalSeoResultsInput = {
    update: XOR<AuditUpdateWithoutTechnicalSeoResultsInput, AuditUncheckedUpdateWithoutTechnicalSeoResultsInput>
    create: XOR<AuditCreateWithoutTechnicalSeoResultsInput, AuditUncheckedCreateWithoutTechnicalSeoResultsInput>
    where?: AuditWhereInput
  }

  export type AuditUpdateToOneWithWhereWithoutTechnicalSeoResultsInput = {
    where?: AuditWhereInput
    data: XOR<AuditUpdateWithoutTechnicalSeoResultsInput, AuditUncheckedUpdateWithoutTechnicalSeoResultsInput>
  }

  export type AuditUpdateWithoutTechnicalSeoResultsInput = {
    id?: StringFieldUpdateOperationsInput | string
    targetUrl?: StringFieldUpdateOperationsInput | string
    status?: EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus
    progress?: IntFieldUpdateOperationsInput | number
    currentStage?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    maxPages?: IntFieldUpdateOperationsInput | number
    maxDepth?: IntFieldUpdateOperationsInput | number
    pagesDiscovered?: IntFieldUpdateOperationsInput | number
    pagesCrawled?: IntFieldUpdateOperationsInput | number
    crawlDurationMs?: NullableIntFieldUpdateOperationsInput | number | null
    overallScore?: NullableFloatFieldUpdateOperationsInput | number | null
    seoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    performanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    technicalSeoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    accessibilityScore?: NullableFloatFieldUpdateOperationsInput | number | null
    linkHealthScore?: NullableFloatFieldUpdateOperationsInput | number | null
    criticalIssuesCount?: IntFieldUpdateOperationsInput | number
    highIssuesCount?: IntFieldUpdateOperationsInput | number
    mediumIssuesCount?: IntFieldUpdateOperationsInput | number
    lowIssuesCount?: IntFieldUpdateOperationsInput | number
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutAuditsNestedInput
    website?: WebsiteUpdateOneRequiredWithoutAuditsNestedInput
    crawledPages?: CrawledPageUpdateManyWithoutAuditNestedInput
    seoIssues?: SEOIssueUpdateManyWithoutAuditNestedInput
    brokenLinks?: BrokenLinkUpdateManyWithoutAuditNestedInput
    performanceResults?: PerformanceResultUpdateManyWithoutAuditNestedInput
    accessibilityIssues?: AccessibilityIssueUpdateManyWithoutAuditNestedInput
    auditHistory?: AuditHistoryUpdateOneWithoutAuditNestedInput
    report?: ReportUpdateOneWithoutAuditNestedInput
  }

  export type AuditUncheckedUpdateWithoutTechnicalSeoResultsInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    websiteId?: StringFieldUpdateOperationsInput | string
    targetUrl?: StringFieldUpdateOperationsInput | string
    status?: EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus
    progress?: IntFieldUpdateOperationsInput | number
    currentStage?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    maxPages?: IntFieldUpdateOperationsInput | number
    maxDepth?: IntFieldUpdateOperationsInput | number
    pagesDiscovered?: IntFieldUpdateOperationsInput | number
    pagesCrawled?: IntFieldUpdateOperationsInput | number
    crawlDurationMs?: NullableIntFieldUpdateOperationsInput | number | null
    overallScore?: NullableFloatFieldUpdateOperationsInput | number | null
    seoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    performanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    technicalSeoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    accessibilityScore?: NullableFloatFieldUpdateOperationsInput | number | null
    linkHealthScore?: NullableFloatFieldUpdateOperationsInput | number | null
    criticalIssuesCount?: IntFieldUpdateOperationsInput | number
    highIssuesCount?: IntFieldUpdateOperationsInput | number
    mediumIssuesCount?: IntFieldUpdateOperationsInput | number
    lowIssuesCount?: IntFieldUpdateOperationsInput | number
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    crawledPages?: CrawledPageUncheckedUpdateManyWithoutAuditNestedInput
    seoIssues?: SEOIssueUncheckedUpdateManyWithoutAuditNestedInput
    brokenLinks?: BrokenLinkUncheckedUpdateManyWithoutAuditNestedInput
    performanceResults?: PerformanceResultUncheckedUpdateManyWithoutAuditNestedInput
    accessibilityIssues?: AccessibilityIssueUncheckedUpdateManyWithoutAuditNestedInput
    auditHistory?: AuditHistoryUncheckedUpdateOneWithoutAuditNestedInput
    report?: ReportUncheckedUpdateOneWithoutAuditNestedInput
  }

  export type AuditCreateWithoutAccessibilityIssuesInput = {
    id?: string
    targetUrl: string
    status?: $Enums.AuditStatus
    progress?: number
    currentStage?: string
    errorMessage?: string | null
    maxPages?: number
    maxDepth?: number
    pagesDiscovered?: number
    pagesCrawled?: number
    crawlDurationMs?: number | null
    overallScore?: number | null
    seoScore?: number | null
    performanceScore?: number | null
    technicalSeoScore?: number | null
    accessibilityScore?: number | null
    linkHealthScore?: number | null
    criticalIssuesCount?: number
    highIssuesCount?: number
    mediumIssuesCount?: number
    lowIssuesCount?: number
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutAuditsInput
    website: WebsiteCreateNestedOneWithoutAuditsInput
    crawledPages?: CrawledPageCreateNestedManyWithoutAuditInput
    seoIssues?: SEOIssueCreateNestedManyWithoutAuditInput
    brokenLinks?: BrokenLinkCreateNestedManyWithoutAuditInput
    performanceResults?: PerformanceResultCreateNestedManyWithoutAuditInput
    technicalSeoResults?: TechnicalSEOResultCreateNestedManyWithoutAuditInput
    auditHistory?: AuditHistoryCreateNestedOneWithoutAuditInput
    report?: ReportCreateNestedOneWithoutAuditInput
  }

  export type AuditUncheckedCreateWithoutAccessibilityIssuesInput = {
    id?: string
    userId: string
    websiteId: string
    targetUrl: string
    status?: $Enums.AuditStatus
    progress?: number
    currentStage?: string
    errorMessage?: string | null
    maxPages?: number
    maxDepth?: number
    pagesDiscovered?: number
    pagesCrawled?: number
    crawlDurationMs?: number | null
    overallScore?: number | null
    seoScore?: number | null
    performanceScore?: number | null
    technicalSeoScore?: number | null
    accessibilityScore?: number | null
    linkHealthScore?: number | null
    criticalIssuesCount?: number
    highIssuesCount?: number
    mediumIssuesCount?: number
    lowIssuesCount?: number
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    crawledPages?: CrawledPageUncheckedCreateNestedManyWithoutAuditInput
    seoIssues?: SEOIssueUncheckedCreateNestedManyWithoutAuditInput
    brokenLinks?: BrokenLinkUncheckedCreateNestedManyWithoutAuditInput
    performanceResults?: PerformanceResultUncheckedCreateNestedManyWithoutAuditInput
    technicalSeoResults?: TechnicalSEOResultUncheckedCreateNestedManyWithoutAuditInput
    auditHistory?: AuditHistoryUncheckedCreateNestedOneWithoutAuditInput
    report?: ReportUncheckedCreateNestedOneWithoutAuditInput
  }

  export type AuditCreateOrConnectWithoutAccessibilityIssuesInput = {
    where: AuditWhereUniqueInput
    create: XOR<AuditCreateWithoutAccessibilityIssuesInput, AuditUncheckedCreateWithoutAccessibilityIssuesInput>
  }

  export type AuditUpsertWithoutAccessibilityIssuesInput = {
    update: XOR<AuditUpdateWithoutAccessibilityIssuesInput, AuditUncheckedUpdateWithoutAccessibilityIssuesInput>
    create: XOR<AuditCreateWithoutAccessibilityIssuesInput, AuditUncheckedCreateWithoutAccessibilityIssuesInput>
    where?: AuditWhereInput
  }

  export type AuditUpdateToOneWithWhereWithoutAccessibilityIssuesInput = {
    where?: AuditWhereInput
    data: XOR<AuditUpdateWithoutAccessibilityIssuesInput, AuditUncheckedUpdateWithoutAccessibilityIssuesInput>
  }

  export type AuditUpdateWithoutAccessibilityIssuesInput = {
    id?: StringFieldUpdateOperationsInput | string
    targetUrl?: StringFieldUpdateOperationsInput | string
    status?: EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus
    progress?: IntFieldUpdateOperationsInput | number
    currentStage?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    maxPages?: IntFieldUpdateOperationsInput | number
    maxDepth?: IntFieldUpdateOperationsInput | number
    pagesDiscovered?: IntFieldUpdateOperationsInput | number
    pagesCrawled?: IntFieldUpdateOperationsInput | number
    crawlDurationMs?: NullableIntFieldUpdateOperationsInput | number | null
    overallScore?: NullableFloatFieldUpdateOperationsInput | number | null
    seoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    performanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    technicalSeoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    accessibilityScore?: NullableFloatFieldUpdateOperationsInput | number | null
    linkHealthScore?: NullableFloatFieldUpdateOperationsInput | number | null
    criticalIssuesCount?: IntFieldUpdateOperationsInput | number
    highIssuesCount?: IntFieldUpdateOperationsInput | number
    mediumIssuesCount?: IntFieldUpdateOperationsInput | number
    lowIssuesCount?: IntFieldUpdateOperationsInput | number
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutAuditsNestedInput
    website?: WebsiteUpdateOneRequiredWithoutAuditsNestedInput
    crawledPages?: CrawledPageUpdateManyWithoutAuditNestedInput
    seoIssues?: SEOIssueUpdateManyWithoutAuditNestedInput
    brokenLinks?: BrokenLinkUpdateManyWithoutAuditNestedInput
    performanceResults?: PerformanceResultUpdateManyWithoutAuditNestedInput
    technicalSeoResults?: TechnicalSEOResultUpdateManyWithoutAuditNestedInput
    auditHistory?: AuditHistoryUpdateOneWithoutAuditNestedInput
    report?: ReportUpdateOneWithoutAuditNestedInput
  }

  export type AuditUncheckedUpdateWithoutAccessibilityIssuesInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    websiteId?: StringFieldUpdateOperationsInput | string
    targetUrl?: StringFieldUpdateOperationsInput | string
    status?: EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus
    progress?: IntFieldUpdateOperationsInput | number
    currentStage?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    maxPages?: IntFieldUpdateOperationsInput | number
    maxDepth?: IntFieldUpdateOperationsInput | number
    pagesDiscovered?: IntFieldUpdateOperationsInput | number
    pagesCrawled?: IntFieldUpdateOperationsInput | number
    crawlDurationMs?: NullableIntFieldUpdateOperationsInput | number | null
    overallScore?: NullableFloatFieldUpdateOperationsInput | number | null
    seoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    performanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    technicalSeoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    accessibilityScore?: NullableFloatFieldUpdateOperationsInput | number | null
    linkHealthScore?: NullableFloatFieldUpdateOperationsInput | number | null
    criticalIssuesCount?: IntFieldUpdateOperationsInput | number
    highIssuesCount?: IntFieldUpdateOperationsInput | number
    mediumIssuesCount?: IntFieldUpdateOperationsInput | number
    lowIssuesCount?: IntFieldUpdateOperationsInput | number
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    crawledPages?: CrawledPageUncheckedUpdateManyWithoutAuditNestedInput
    seoIssues?: SEOIssueUncheckedUpdateManyWithoutAuditNestedInput
    brokenLinks?: BrokenLinkUncheckedUpdateManyWithoutAuditNestedInput
    performanceResults?: PerformanceResultUncheckedUpdateManyWithoutAuditNestedInput
    technicalSeoResults?: TechnicalSEOResultUncheckedUpdateManyWithoutAuditNestedInput
    auditHistory?: AuditHistoryUncheckedUpdateOneWithoutAuditNestedInput
    report?: ReportUncheckedUpdateOneWithoutAuditNestedInput
  }

  export type WebsiteCreateWithoutAuditHistoriesInput = {
    id?: string
    domain: string
    baseUrl: string
    name?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutWebsitesInput
    audits?: AuditCreateNestedManyWithoutWebsiteInput
  }

  export type WebsiteUncheckedCreateWithoutAuditHistoriesInput = {
    id?: string
    userId: string
    domain: string
    baseUrl: string
    name?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    audits?: AuditUncheckedCreateNestedManyWithoutWebsiteInput
  }

  export type WebsiteCreateOrConnectWithoutAuditHistoriesInput = {
    where: WebsiteWhereUniqueInput
    create: XOR<WebsiteCreateWithoutAuditHistoriesInput, WebsiteUncheckedCreateWithoutAuditHistoriesInput>
  }

  export type AuditCreateWithoutAuditHistoryInput = {
    id?: string
    targetUrl: string
    status?: $Enums.AuditStatus
    progress?: number
    currentStage?: string
    errorMessage?: string | null
    maxPages?: number
    maxDepth?: number
    pagesDiscovered?: number
    pagesCrawled?: number
    crawlDurationMs?: number | null
    overallScore?: number | null
    seoScore?: number | null
    performanceScore?: number | null
    technicalSeoScore?: number | null
    accessibilityScore?: number | null
    linkHealthScore?: number | null
    criticalIssuesCount?: number
    highIssuesCount?: number
    mediumIssuesCount?: number
    lowIssuesCount?: number
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutAuditsInput
    website: WebsiteCreateNestedOneWithoutAuditsInput
    crawledPages?: CrawledPageCreateNestedManyWithoutAuditInput
    seoIssues?: SEOIssueCreateNestedManyWithoutAuditInput
    brokenLinks?: BrokenLinkCreateNestedManyWithoutAuditInput
    performanceResults?: PerformanceResultCreateNestedManyWithoutAuditInput
    technicalSeoResults?: TechnicalSEOResultCreateNestedManyWithoutAuditInput
    accessibilityIssues?: AccessibilityIssueCreateNestedManyWithoutAuditInput
    report?: ReportCreateNestedOneWithoutAuditInput
  }

  export type AuditUncheckedCreateWithoutAuditHistoryInput = {
    id?: string
    userId: string
    websiteId: string
    targetUrl: string
    status?: $Enums.AuditStatus
    progress?: number
    currentStage?: string
    errorMessage?: string | null
    maxPages?: number
    maxDepth?: number
    pagesDiscovered?: number
    pagesCrawled?: number
    crawlDurationMs?: number | null
    overallScore?: number | null
    seoScore?: number | null
    performanceScore?: number | null
    technicalSeoScore?: number | null
    accessibilityScore?: number | null
    linkHealthScore?: number | null
    criticalIssuesCount?: number
    highIssuesCount?: number
    mediumIssuesCount?: number
    lowIssuesCount?: number
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    crawledPages?: CrawledPageUncheckedCreateNestedManyWithoutAuditInput
    seoIssues?: SEOIssueUncheckedCreateNestedManyWithoutAuditInput
    brokenLinks?: BrokenLinkUncheckedCreateNestedManyWithoutAuditInput
    performanceResults?: PerformanceResultUncheckedCreateNestedManyWithoutAuditInput
    technicalSeoResults?: TechnicalSEOResultUncheckedCreateNestedManyWithoutAuditInput
    accessibilityIssues?: AccessibilityIssueUncheckedCreateNestedManyWithoutAuditInput
    report?: ReportUncheckedCreateNestedOneWithoutAuditInput
  }

  export type AuditCreateOrConnectWithoutAuditHistoryInput = {
    where: AuditWhereUniqueInput
    create: XOR<AuditCreateWithoutAuditHistoryInput, AuditUncheckedCreateWithoutAuditHistoryInput>
  }

  export type WebsiteUpsertWithoutAuditHistoriesInput = {
    update: XOR<WebsiteUpdateWithoutAuditHistoriesInput, WebsiteUncheckedUpdateWithoutAuditHistoriesInput>
    create: XOR<WebsiteCreateWithoutAuditHistoriesInput, WebsiteUncheckedCreateWithoutAuditHistoriesInput>
    where?: WebsiteWhereInput
  }

  export type WebsiteUpdateToOneWithWhereWithoutAuditHistoriesInput = {
    where?: WebsiteWhereInput
    data: XOR<WebsiteUpdateWithoutAuditHistoriesInput, WebsiteUncheckedUpdateWithoutAuditHistoriesInput>
  }

  export type WebsiteUpdateWithoutAuditHistoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    domain?: StringFieldUpdateOperationsInput | string
    baseUrl?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutWebsitesNestedInput
    audits?: AuditUpdateManyWithoutWebsiteNestedInput
  }

  export type WebsiteUncheckedUpdateWithoutAuditHistoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    domain?: StringFieldUpdateOperationsInput | string
    baseUrl?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    audits?: AuditUncheckedUpdateManyWithoutWebsiteNestedInput
  }

  export type AuditUpsertWithoutAuditHistoryInput = {
    update: XOR<AuditUpdateWithoutAuditHistoryInput, AuditUncheckedUpdateWithoutAuditHistoryInput>
    create: XOR<AuditCreateWithoutAuditHistoryInput, AuditUncheckedCreateWithoutAuditHistoryInput>
    where?: AuditWhereInput
  }

  export type AuditUpdateToOneWithWhereWithoutAuditHistoryInput = {
    where?: AuditWhereInput
    data: XOR<AuditUpdateWithoutAuditHistoryInput, AuditUncheckedUpdateWithoutAuditHistoryInput>
  }

  export type AuditUpdateWithoutAuditHistoryInput = {
    id?: StringFieldUpdateOperationsInput | string
    targetUrl?: StringFieldUpdateOperationsInput | string
    status?: EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus
    progress?: IntFieldUpdateOperationsInput | number
    currentStage?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    maxPages?: IntFieldUpdateOperationsInput | number
    maxDepth?: IntFieldUpdateOperationsInput | number
    pagesDiscovered?: IntFieldUpdateOperationsInput | number
    pagesCrawled?: IntFieldUpdateOperationsInput | number
    crawlDurationMs?: NullableIntFieldUpdateOperationsInput | number | null
    overallScore?: NullableFloatFieldUpdateOperationsInput | number | null
    seoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    performanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    technicalSeoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    accessibilityScore?: NullableFloatFieldUpdateOperationsInput | number | null
    linkHealthScore?: NullableFloatFieldUpdateOperationsInput | number | null
    criticalIssuesCount?: IntFieldUpdateOperationsInput | number
    highIssuesCount?: IntFieldUpdateOperationsInput | number
    mediumIssuesCount?: IntFieldUpdateOperationsInput | number
    lowIssuesCount?: IntFieldUpdateOperationsInput | number
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutAuditsNestedInput
    website?: WebsiteUpdateOneRequiredWithoutAuditsNestedInput
    crawledPages?: CrawledPageUpdateManyWithoutAuditNestedInput
    seoIssues?: SEOIssueUpdateManyWithoutAuditNestedInput
    brokenLinks?: BrokenLinkUpdateManyWithoutAuditNestedInput
    performanceResults?: PerformanceResultUpdateManyWithoutAuditNestedInput
    technicalSeoResults?: TechnicalSEOResultUpdateManyWithoutAuditNestedInput
    accessibilityIssues?: AccessibilityIssueUpdateManyWithoutAuditNestedInput
    report?: ReportUpdateOneWithoutAuditNestedInput
  }

  export type AuditUncheckedUpdateWithoutAuditHistoryInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    websiteId?: StringFieldUpdateOperationsInput | string
    targetUrl?: StringFieldUpdateOperationsInput | string
    status?: EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus
    progress?: IntFieldUpdateOperationsInput | number
    currentStage?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    maxPages?: IntFieldUpdateOperationsInput | number
    maxDepth?: IntFieldUpdateOperationsInput | number
    pagesDiscovered?: IntFieldUpdateOperationsInput | number
    pagesCrawled?: IntFieldUpdateOperationsInput | number
    crawlDurationMs?: NullableIntFieldUpdateOperationsInput | number | null
    overallScore?: NullableFloatFieldUpdateOperationsInput | number | null
    seoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    performanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    technicalSeoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    accessibilityScore?: NullableFloatFieldUpdateOperationsInput | number | null
    linkHealthScore?: NullableFloatFieldUpdateOperationsInput | number | null
    criticalIssuesCount?: IntFieldUpdateOperationsInput | number
    highIssuesCount?: IntFieldUpdateOperationsInput | number
    mediumIssuesCount?: IntFieldUpdateOperationsInput | number
    lowIssuesCount?: IntFieldUpdateOperationsInput | number
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    crawledPages?: CrawledPageUncheckedUpdateManyWithoutAuditNestedInput
    seoIssues?: SEOIssueUncheckedUpdateManyWithoutAuditNestedInput
    brokenLinks?: BrokenLinkUncheckedUpdateManyWithoutAuditNestedInput
    performanceResults?: PerformanceResultUncheckedUpdateManyWithoutAuditNestedInput
    technicalSeoResults?: TechnicalSEOResultUncheckedUpdateManyWithoutAuditNestedInput
    accessibilityIssues?: AccessibilityIssueUncheckedUpdateManyWithoutAuditNestedInput
    report?: ReportUncheckedUpdateOneWithoutAuditNestedInput
  }

  export type AuditCreateWithoutReportInput = {
    id?: string
    targetUrl: string
    status?: $Enums.AuditStatus
    progress?: number
    currentStage?: string
    errorMessage?: string | null
    maxPages?: number
    maxDepth?: number
    pagesDiscovered?: number
    pagesCrawled?: number
    crawlDurationMs?: number | null
    overallScore?: number | null
    seoScore?: number | null
    performanceScore?: number | null
    technicalSeoScore?: number | null
    accessibilityScore?: number | null
    linkHealthScore?: number | null
    criticalIssuesCount?: number
    highIssuesCount?: number
    mediumIssuesCount?: number
    lowIssuesCount?: number
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutAuditsInput
    website: WebsiteCreateNestedOneWithoutAuditsInput
    crawledPages?: CrawledPageCreateNestedManyWithoutAuditInput
    seoIssues?: SEOIssueCreateNestedManyWithoutAuditInput
    brokenLinks?: BrokenLinkCreateNestedManyWithoutAuditInput
    performanceResults?: PerformanceResultCreateNestedManyWithoutAuditInput
    technicalSeoResults?: TechnicalSEOResultCreateNestedManyWithoutAuditInput
    accessibilityIssues?: AccessibilityIssueCreateNestedManyWithoutAuditInput
    auditHistory?: AuditHistoryCreateNestedOneWithoutAuditInput
  }

  export type AuditUncheckedCreateWithoutReportInput = {
    id?: string
    userId: string
    websiteId: string
    targetUrl: string
    status?: $Enums.AuditStatus
    progress?: number
    currentStage?: string
    errorMessage?: string | null
    maxPages?: number
    maxDepth?: number
    pagesDiscovered?: number
    pagesCrawled?: number
    crawlDurationMs?: number | null
    overallScore?: number | null
    seoScore?: number | null
    performanceScore?: number | null
    technicalSeoScore?: number | null
    accessibilityScore?: number | null
    linkHealthScore?: number | null
    criticalIssuesCount?: number
    highIssuesCount?: number
    mediumIssuesCount?: number
    lowIssuesCount?: number
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    crawledPages?: CrawledPageUncheckedCreateNestedManyWithoutAuditInput
    seoIssues?: SEOIssueUncheckedCreateNestedManyWithoutAuditInput
    brokenLinks?: BrokenLinkUncheckedCreateNestedManyWithoutAuditInput
    performanceResults?: PerformanceResultUncheckedCreateNestedManyWithoutAuditInput
    technicalSeoResults?: TechnicalSEOResultUncheckedCreateNestedManyWithoutAuditInput
    accessibilityIssues?: AccessibilityIssueUncheckedCreateNestedManyWithoutAuditInput
    auditHistory?: AuditHistoryUncheckedCreateNestedOneWithoutAuditInput
  }

  export type AuditCreateOrConnectWithoutReportInput = {
    where: AuditWhereUniqueInput
    create: XOR<AuditCreateWithoutReportInput, AuditUncheckedCreateWithoutReportInput>
  }

  export type AuditUpsertWithoutReportInput = {
    update: XOR<AuditUpdateWithoutReportInput, AuditUncheckedUpdateWithoutReportInput>
    create: XOR<AuditCreateWithoutReportInput, AuditUncheckedCreateWithoutReportInput>
    where?: AuditWhereInput
  }

  export type AuditUpdateToOneWithWhereWithoutReportInput = {
    where?: AuditWhereInput
    data: XOR<AuditUpdateWithoutReportInput, AuditUncheckedUpdateWithoutReportInput>
  }

  export type AuditUpdateWithoutReportInput = {
    id?: StringFieldUpdateOperationsInput | string
    targetUrl?: StringFieldUpdateOperationsInput | string
    status?: EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus
    progress?: IntFieldUpdateOperationsInput | number
    currentStage?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    maxPages?: IntFieldUpdateOperationsInput | number
    maxDepth?: IntFieldUpdateOperationsInput | number
    pagesDiscovered?: IntFieldUpdateOperationsInput | number
    pagesCrawled?: IntFieldUpdateOperationsInput | number
    crawlDurationMs?: NullableIntFieldUpdateOperationsInput | number | null
    overallScore?: NullableFloatFieldUpdateOperationsInput | number | null
    seoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    performanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    technicalSeoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    accessibilityScore?: NullableFloatFieldUpdateOperationsInput | number | null
    linkHealthScore?: NullableFloatFieldUpdateOperationsInput | number | null
    criticalIssuesCount?: IntFieldUpdateOperationsInput | number
    highIssuesCount?: IntFieldUpdateOperationsInput | number
    mediumIssuesCount?: IntFieldUpdateOperationsInput | number
    lowIssuesCount?: IntFieldUpdateOperationsInput | number
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutAuditsNestedInput
    website?: WebsiteUpdateOneRequiredWithoutAuditsNestedInput
    crawledPages?: CrawledPageUpdateManyWithoutAuditNestedInput
    seoIssues?: SEOIssueUpdateManyWithoutAuditNestedInput
    brokenLinks?: BrokenLinkUpdateManyWithoutAuditNestedInput
    performanceResults?: PerformanceResultUpdateManyWithoutAuditNestedInput
    technicalSeoResults?: TechnicalSEOResultUpdateManyWithoutAuditNestedInput
    accessibilityIssues?: AccessibilityIssueUpdateManyWithoutAuditNestedInput
    auditHistory?: AuditHistoryUpdateOneWithoutAuditNestedInput
  }

  export type AuditUncheckedUpdateWithoutReportInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    websiteId?: StringFieldUpdateOperationsInput | string
    targetUrl?: StringFieldUpdateOperationsInput | string
    status?: EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus
    progress?: IntFieldUpdateOperationsInput | number
    currentStage?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    maxPages?: IntFieldUpdateOperationsInput | number
    maxDepth?: IntFieldUpdateOperationsInput | number
    pagesDiscovered?: IntFieldUpdateOperationsInput | number
    pagesCrawled?: IntFieldUpdateOperationsInput | number
    crawlDurationMs?: NullableIntFieldUpdateOperationsInput | number | null
    overallScore?: NullableFloatFieldUpdateOperationsInput | number | null
    seoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    performanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    technicalSeoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    accessibilityScore?: NullableFloatFieldUpdateOperationsInput | number | null
    linkHealthScore?: NullableFloatFieldUpdateOperationsInput | number | null
    criticalIssuesCount?: IntFieldUpdateOperationsInput | number
    highIssuesCount?: IntFieldUpdateOperationsInput | number
    mediumIssuesCount?: IntFieldUpdateOperationsInput | number
    lowIssuesCount?: IntFieldUpdateOperationsInput | number
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    crawledPages?: CrawledPageUncheckedUpdateManyWithoutAuditNestedInput
    seoIssues?: SEOIssueUncheckedUpdateManyWithoutAuditNestedInput
    brokenLinks?: BrokenLinkUncheckedUpdateManyWithoutAuditNestedInput
    performanceResults?: PerformanceResultUncheckedUpdateManyWithoutAuditNestedInput
    technicalSeoResults?: TechnicalSEOResultUncheckedUpdateManyWithoutAuditNestedInput
    accessibilityIssues?: AccessibilityIssueUncheckedUpdateManyWithoutAuditNestedInput
    auditHistory?: AuditHistoryUncheckedUpdateOneWithoutAuditNestedInput
  }

  export type WebsiteCreateManyUserInput = {
    id?: string
    domain: string
    baseUrl: string
    name?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AuditCreateManyUserInput = {
    id?: string
    websiteId: string
    targetUrl: string
    status?: $Enums.AuditStatus
    progress?: number
    currentStage?: string
    errorMessage?: string | null
    maxPages?: number
    maxDepth?: number
    pagesDiscovered?: number
    pagesCrawled?: number
    crawlDurationMs?: number | null
    overallScore?: number | null
    seoScore?: number | null
    performanceScore?: number | null
    technicalSeoScore?: number | null
    accessibilityScore?: number | null
    linkHealthScore?: number | null
    criticalIssuesCount?: number
    highIssuesCount?: number
    mediumIssuesCount?: number
    lowIssuesCount?: number
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WebsiteUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    domain?: StringFieldUpdateOperationsInput | string
    baseUrl?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    audits?: AuditUpdateManyWithoutWebsiteNestedInput
    auditHistories?: AuditHistoryUpdateManyWithoutWebsiteNestedInput
  }

  export type WebsiteUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    domain?: StringFieldUpdateOperationsInput | string
    baseUrl?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    audits?: AuditUncheckedUpdateManyWithoutWebsiteNestedInput
    auditHistories?: AuditHistoryUncheckedUpdateManyWithoutWebsiteNestedInput
  }

  export type WebsiteUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    domain?: StringFieldUpdateOperationsInput | string
    baseUrl?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    targetUrl?: StringFieldUpdateOperationsInput | string
    status?: EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus
    progress?: IntFieldUpdateOperationsInput | number
    currentStage?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    maxPages?: IntFieldUpdateOperationsInput | number
    maxDepth?: IntFieldUpdateOperationsInput | number
    pagesDiscovered?: IntFieldUpdateOperationsInput | number
    pagesCrawled?: IntFieldUpdateOperationsInput | number
    crawlDurationMs?: NullableIntFieldUpdateOperationsInput | number | null
    overallScore?: NullableFloatFieldUpdateOperationsInput | number | null
    seoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    performanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    technicalSeoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    accessibilityScore?: NullableFloatFieldUpdateOperationsInput | number | null
    linkHealthScore?: NullableFloatFieldUpdateOperationsInput | number | null
    criticalIssuesCount?: IntFieldUpdateOperationsInput | number
    highIssuesCount?: IntFieldUpdateOperationsInput | number
    mediumIssuesCount?: IntFieldUpdateOperationsInput | number
    lowIssuesCount?: IntFieldUpdateOperationsInput | number
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    website?: WebsiteUpdateOneRequiredWithoutAuditsNestedInput
    crawledPages?: CrawledPageUpdateManyWithoutAuditNestedInput
    seoIssues?: SEOIssueUpdateManyWithoutAuditNestedInput
    brokenLinks?: BrokenLinkUpdateManyWithoutAuditNestedInput
    performanceResults?: PerformanceResultUpdateManyWithoutAuditNestedInput
    technicalSeoResults?: TechnicalSEOResultUpdateManyWithoutAuditNestedInput
    accessibilityIssues?: AccessibilityIssueUpdateManyWithoutAuditNestedInput
    auditHistory?: AuditHistoryUpdateOneWithoutAuditNestedInput
    report?: ReportUpdateOneWithoutAuditNestedInput
  }

  export type AuditUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    websiteId?: StringFieldUpdateOperationsInput | string
    targetUrl?: StringFieldUpdateOperationsInput | string
    status?: EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus
    progress?: IntFieldUpdateOperationsInput | number
    currentStage?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    maxPages?: IntFieldUpdateOperationsInput | number
    maxDepth?: IntFieldUpdateOperationsInput | number
    pagesDiscovered?: IntFieldUpdateOperationsInput | number
    pagesCrawled?: IntFieldUpdateOperationsInput | number
    crawlDurationMs?: NullableIntFieldUpdateOperationsInput | number | null
    overallScore?: NullableFloatFieldUpdateOperationsInput | number | null
    seoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    performanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    technicalSeoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    accessibilityScore?: NullableFloatFieldUpdateOperationsInput | number | null
    linkHealthScore?: NullableFloatFieldUpdateOperationsInput | number | null
    criticalIssuesCount?: IntFieldUpdateOperationsInput | number
    highIssuesCount?: IntFieldUpdateOperationsInput | number
    mediumIssuesCount?: IntFieldUpdateOperationsInput | number
    lowIssuesCount?: IntFieldUpdateOperationsInput | number
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    crawledPages?: CrawledPageUncheckedUpdateManyWithoutAuditNestedInput
    seoIssues?: SEOIssueUncheckedUpdateManyWithoutAuditNestedInput
    brokenLinks?: BrokenLinkUncheckedUpdateManyWithoutAuditNestedInput
    performanceResults?: PerformanceResultUncheckedUpdateManyWithoutAuditNestedInput
    technicalSeoResults?: TechnicalSEOResultUncheckedUpdateManyWithoutAuditNestedInput
    accessibilityIssues?: AccessibilityIssueUncheckedUpdateManyWithoutAuditNestedInput
    auditHistory?: AuditHistoryUncheckedUpdateOneWithoutAuditNestedInput
    report?: ReportUncheckedUpdateOneWithoutAuditNestedInput
  }

  export type AuditUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    websiteId?: StringFieldUpdateOperationsInput | string
    targetUrl?: StringFieldUpdateOperationsInput | string
    status?: EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus
    progress?: IntFieldUpdateOperationsInput | number
    currentStage?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    maxPages?: IntFieldUpdateOperationsInput | number
    maxDepth?: IntFieldUpdateOperationsInput | number
    pagesDiscovered?: IntFieldUpdateOperationsInput | number
    pagesCrawled?: IntFieldUpdateOperationsInput | number
    crawlDurationMs?: NullableIntFieldUpdateOperationsInput | number | null
    overallScore?: NullableFloatFieldUpdateOperationsInput | number | null
    seoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    performanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    technicalSeoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    accessibilityScore?: NullableFloatFieldUpdateOperationsInput | number | null
    linkHealthScore?: NullableFloatFieldUpdateOperationsInput | number | null
    criticalIssuesCount?: IntFieldUpdateOperationsInput | number
    highIssuesCount?: IntFieldUpdateOperationsInput | number
    mediumIssuesCount?: IntFieldUpdateOperationsInput | number
    lowIssuesCount?: IntFieldUpdateOperationsInput | number
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditCreateManyWebsiteInput = {
    id?: string
    userId: string
    targetUrl: string
    status?: $Enums.AuditStatus
    progress?: number
    currentStage?: string
    errorMessage?: string | null
    maxPages?: number
    maxDepth?: number
    pagesDiscovered?: number
    pagesCrawled?: number
    crawlDurationMs?: number | null
    overallScore?: number | null
    seoScore?: number | null
    performanceScore?: number | null
    technicalSeoScore?: number | null
    accessibilityScore?: number | null
    linkHealthScore?: number | null
    criticalIssuesCount?: number
    highIssuesCount?: number
    mediumIssuesCount?: number
    lowIssuesCount?: number
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AuditHistoryCreateManyWebsiteInput = {
    id?: string
    auditId: string
    overallScore: number
    seoScore: number
    performanceScore: number
    technicalSeoScore: number
    accessibilityScore: number
    linkHealthScore: number
    pagesCrawled: number
    totalIssues: number
    recordedAt?: Date | string
  }

  export type AuditUpdateWithoutWebsiteInput = {
    id?: StringFieldUpdateOperationsInput | string
    targetUrl?: StringFieldUpdateOperationsInput | string
    status?: EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus
    progress?: IntFieldUpdateOperationsInput | number
    currentStage?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    maxPages?: IntFieldUpdateOperationsInput | number
    maxDepth?: IntFieldUpdateOperationsInput | number
    pagesDiscovered?: IntFieldUpdateOperationsInput | number
    pagesCrawled?: IntFieldUpdateOperationsInput | number
    crawlDurationMs?: NullableIntFieldUpdateOperationsInput | number | null
    overallScore?: NullableFloatFieldUpdateOperationsInput | number | null
    seoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    performanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    technicalSeoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    accessibilityScore?: NullableFloatFieldUpdateOperationsInput | number | null
    linkHealthScore?: NullableFloatFieldUpdateOperationsInput | number | null
    criticalIssuesCount?: IntFieldUpdateOperationsInput | number
    highIssuesCount?: IntFieldUpdateOperationsInput | number
    mediumIssuesCount?: IntFieldUpdateOperationsInput | number
    lowIssuesCount?: IntFieldUpdateOperationsInput | number
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutAuditsNestedInput
    crawledPages?: CrawledPageUpdateManyWithoutAuditNestedInput
    seoIssues?: SEOIssueUpdateManyWithoutAuditNestedInput
    brokenLinks?: BrokenLinkUpdateManyWithoutAuditNestedInput
    performanceResults?: PerformanceResultUpdateManyWithoutAuditNestedInput
    technicalSeoResults?: TechnicalSEOResultUpdateManyWithoutAuditNestedInput
    accessibilityIssues?: AccessibilityIssueUpdateManyWithoutAuditNestedInput
    auditHistory?: AuditHistoryUpdateOneWithoutAuditNestedInput
    report?: ReportUpdateOneWithoutAuditNestedInput
  }

  export type AuditUncheckedUpdateWithoutWebsiteInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    targetUrl?: StringFieldUpdateOperationsInput | string
    status?: EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus
    progress?: IntFieldUpdateOperationsInput | number
    currentStage?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    maxPages?: IntFieldUpdateOperationsInput | number
    maxDepth?: IntFieldUpdateOperationsInput | number
    pagesDiscovered?: IntFieldUpdateOperationsInput | number
    pagesCrawled?: IntFieldUpdateOperationsInput | number
    crawlDurationMs?: NullableIntFieldUpdateOperationsInput | number | null
    overallScore?: NullableFloatFieldUpdateOperationsInput | number | null
    seoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    performanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    technicalSeoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    accessibilityScore?: NullableFloatFieldUpdateOperationsInput | number | null
    linkHealthScore?: NullableFloatFieldUpdateOperationsInput | number | null
    criticalIssuesCount?: IntFieldUpdateOperationsInput | number
    highIssuesCount?: IntFieldUpdateOperationsInput | number
    mediumIssuesCount?: IntFieldUpdateOperationsInput | number
    lowIssuesCount?: IntFieldUpdateOperationsInput | number
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    crawledPages?: CrawledPageUncheckedUpdateManyWithoutAuditNestedInput
    seoIssues?: SEOIssueUncheckedUpdateManyWithoutAuditNestedInput
    brokenLinks?: BrokenLinkUncheckedUpdateManyWithoutAuditNestedInput
    performanceResults?: PerformanceResultUncheckedUpdateManyWithoutAuditNestedInput
    technicalSeoResults?: TechnicalSEOResultUncheckedUpdateManyWithoutAuditNestedInput
    accessibilityIssues?: AccessibilityIssueUncheckedUpdateManyWithoutAuditNestedInput
    auditHistory?: AuditHistoryUncheckedUpdateOneWithoutAuditNestedInput
    report?: ReportUncheckedUpdateOneWithoutAuditNestedInput
  }

  export type AuditUncheckedUpdateManyWithoutWebsiteInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    targetUrl?: StringFieldUpdateOperationsInput | string
    status?: EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus
    progress?: IntFieldUpdateOperationsInput | number
    currentStage?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    maxPages?: IntFieldUpdateOperationsInput | number
    maxDepth?: IntFieldUpdateOperationsInput | number
    pagesDiscovered?: IntFieldUpdateOperationsInput | number
    pagesCrawled?: IntFieldUpdateOperationsInput | number
    crawlDurationMs?: NullableIntFieldUpdateOperationsInput | number | null
    overallScore?: NullableFloatFieldUpdateOperationsInput | number | null
    seoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    performanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    technicalSeoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    accessibilityScore?: NullableFloatFieldUpdateOperationsInput | number | null
    linkHealthScore?: NullableFloatFieldUpdateOperationsInput | number | null
    criticalIssuesCount?: IntFieldUpdateOperationsInput | number
    highIssuesCount?: IntFieldUpdateOperationsInput | number
    mediumIssuesCount?: IntFieldUpdateOperationsInput | number
    lowIssuesCount?: IntFieldUpdateOperationsInput | number
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditHistoryUpdateWithoutWebsiteInput = {
    id?: StringFieldUpdateOperationsInput | string
    overallScore?: FloatFieldUpdateOperationsInput | number
    seoScore?: FloatFieldUpdateOperationsInput | number
    performanceScore?: FloatFieldUpdateOperationsInput | number
    technicalSeoScore?: FloatFieldUpdateOperationsInput | number
    accessibilityScore?: FloatFieldUpdateOperationsInput | number
    linkHealthScore?: FloatFieldUpdateOperationsInput | number
    pagesCrawled?: IntFieldUpdateOperationsInput | number
    totalIssues?: IntFieldUpdateOperationsInput | number
    recordedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    audit?: AuditUpdateOneRequiredWithoutAuditHistoryNestedInput
  }

  export type AuditHistoryUncheckedUpdateWithoutWebsiteInput = {
    id?: StringFieldUpdateOperationsInput | string
    auditId?: StringFieldUpdateOperationsInput | string
    overallScore?: FloatFieldUpdateOperationsInput | number
    seoScore?: FloatFieldUpdateOperationsInput | number
    performanceScore?: FloatFieldUpdateOperationsInput | number
    technicalSeoScore?: FloatFieldUpdateOperationsInput | number
    accessibilityScore?: FloatFieldUpdateOperationsInput | number
    linkHealthScore?: FloatFieldUpdateOperationsInput | number
    pagesCrawled?: IntFieldUpdateOperationsInput | number
    totalIssues?: IntFieldUpdateOperationsInput | number
    recordedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditHistoryUncheckedUpdateManyWithoutWebsiteInput = {
    id?: StringFieldUpdateOperationsInput | string
    auditId?: StringFieldUpdateOperationsInput | string
    overallScore?: FloatFieldUpdateOperationsInput | number
    seoScore?: FloatFieldUpdateOperationsInput | number
    performanceScore?: FloatFieldUpdateOperationsInput | number
    technicalSeoScore?: FloatFieldUpdateOperationsInput | number
    accessibilityScore?: FloatFieldUpdateOperationsInput | number
    linkHealthScore?: FloatFieldUpdateOperationsInput | number
    pagesCrawled?: IntFieldUpdateOperationsInput | number
    totalIssues?: IntFieldUpdateOperationsInput | number
    recordedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CrawledPageCreateManyAuditInput = {
    id?: string
    url: string
    normalizedUrl: string
    depth?: number
    statusCode?: number | null
    redirectChain?: NullableJsonNullValueInput | InputJsonValue
    contentType?: string | null
    responseTimeMs?: number | null
    pageSizeBytes?: number | null
    title?: string | null
    metaDescription?: string | null
    canonicalUrl?: string | null
    robotsMeta?: string | null
    xRobotsTag?: string | null
    h1Tags?: CrawledPageCreateh1TagsInput | string[]
    h2Count?: number
    wordCount?: number
    imagesTotal?: number
    imagesMissingAlt?: number
    internalLinks?: number
    externalLinks?: number
    hasViewport?: boolean
    hasLangAttr?: boolean
    jsonLdValid?: boolean | null
    createdAt?: Date | string
  }

  export type SEOIssueCreateManyAuditInput = {
    id?: string
    crawledPageId?: string | null
    category: string
    code: string
    title: string
    description: string
    affectedUrl: string
    severity: $Enums.IssueSeverity
    explanation: string
    recommendation: string
    isInconclusive?: boolean
    createdAt?: Date | string
  }

  export type BrokenLinkCreateManyAuditInput = {
    id?: string
    sourceUrl: string
    destinationUrl: string
    anchorText?: string | null
    statusCode?: number | null
    errorReason?: string | null
    linkType: $Enums.LinkType
    redirectCount?: number
    severity: $Enums.IssueSeverity
    recommendation: string
    createdAt?: Date | string
  }

  export type PerformanceResultCreateManyAuditInput = {
    id?: string
    testedUrl: string
    formFactor: $Enums.DeviceFormFactor
    performanceScore?: number | null
    accessibilityScore?: number | null
    bestPracticesScore?: number | null
    seoScore?: number | null
    fcpMs?: number | null
    lcpMs?: number | null
    speedIndexMs?: number | null
    tbtMs?: number | null
    cls?: number | null
    pageWeightBytes?: number | null
    networkRequests?: number | null
    opportunities?: NullableJsonNullValueInput | InputJsonValue
    diagnostics?: NullableJsonNullValueInput | InputJsonValue
    disclaimer?: string
    createdAt?: Date | string
  }

  export type TechnicalSEOResultCreateManyAuditInput = {
    id?: string
    checkKey: string
    checkName: string
    status: $Enums.CheckStatus
    details: string
    explanation: string
    recommendation: string
    createdAt?: Date | string
  }

  export type AccessibilityIssueCreateManyAuditInput = {
    id?: string
    testedUrl: string
    ruleId: string
    impact: $Enums.IssueSeverity
    title: string
    description: string
    affectedElements: JsonNullValueInput | InputJsonValue
    nodesCount?: number
    recommendation: string
    createdAt?: Date | string
  }

  export type CrawledPageUpdateWithoutAuditInput = {
    id?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    normalizedUrl?: StringFieldUpdateOperationsInput | string
    depth?: IntFieldUpdateOperationsInput | number
    statusCode?: NullableIntFieldUpdateOperationsInput | number | null
    redirectChain?: NullableJsonNullValueInput | InputJsonValue
    contentType?: NullableStringFieldUpdateOperationsInput | string | null
    responseTimeMs?: NullableIntFieldUpdateOperationsInput | number | null
    pageSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    title?: NullableStringFieldUpdateOperationsInput | string | null
    metaDescription?: NullableStringFieldUpdateOperationsInput | string | null
    canonicalUrl?: NullableStringFieldUpdateOperationsInput | string | null
    robotsMeta?: NullableStringFieldUpdateOperationsInput | string | null
    xRobotsTag?: NullableStringFieldUpdateOperationsInput | string | null
    h1Tags?: CrawledPageUpdateh1TagsInput | string[]
    h2Count?: IntFieldUpdateOperationsInput | number
    wordCount?: IntFieldUpdateOperationsInput | number
    imagesTotal?: IntFieldUpdateOperationsInput | number
    imagesMissingAlt?: IntFieldUpdateOperationsInput | number
    internalLinks?: IntFieldUpdateOperationsInput | number
    externalLinks?: IntFieldUpdateOperationsInput | number
    hasViewport?: BoolFieldUpdateOperationsInput | boolean
    hasLangAttr?: BoolFieldUpdateOperationsInput | boolean
    jsonLdValid?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    seoIssues?: SEOIssueUpdateManyWithoutCrawledPageNestedInput
  }

  export type CrawledPageUncheckedUpdateWithoutAuditInput = {
    id?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    normalizedUrl?: StringFieldUpdateOperationsInput | string
    depth?: IntFieldUpdateOperationsInput | number
    statusCode?: NullableIntFieldUpdateOperationsInput | number | null
    redirectChain?: NullableJsonNullValueInput | InputJsonValue
    contentType?: NullableStringFieldUpdateOperationsInput | string | null
    responseTimeMs?: NullableIntFieldUpdateOperationsInput | number | null
    pageSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    title?: NullableStringFieldUpdateOperationsInput | string | null
    metaDescription?: NullableStringFieldUpdateOperationsInput | string | null
    canonicalUrl?: NullableStringFieldUpdateOperationsInput | string | null
    robotsMeta?: NullableStringFieldUpdateOperationsInput | string | null
    xRobotsTag?: NullableStringFieldUpdateOperationsInput | string | null
    h1Tags?: CrawledPageUpdateh1TagsInput | string[]
    h2Count?: IntFieldUpdateOperationsInput | number
    wordCount?: IntFieldUpdateOperationsInput | number
    imagesTotal?: IntFieldUpdateOperationsInput | number
    imagesMissingAlt?: IntFieldUpdateOperationsInput | number
    internalLinks?: IntFieldUpdateOperationsInput | number
    externalLinks?: IntFieldUpdateOperationsInput | number
    hasViewport?: BoolFieldUpdateOperationsInput | boolean
    hasLangAttr?: BoolFieldUpdateOperationsInput | boolean
    jsonLdValid?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    seoIssues?: SEOIssueUncheckedUpdateManyWithoutCrawledPageNestedInput
  }

  export type CrawledPageUncheckedUpdateManyWithoutAuditInput = {
    id?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    normalizedUrl?: StringFieldUpdateOperationsInput | string
    depth?: IntFieldUpdateOperationsInput | number
    statusCode?: NullableIntFieldUpdateOperationsInput | number | null
    redirectChain?: NullableJsonNullValueInput | InputJsonValue
    contentType?: NullableStringFieldUpdateOperationsInput | string | null
    responseTimeMs?: NullableIntFieldUpdateOperationsInput | number | null
    pageSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    title?: NullableStringFieldUpdateOperationsInput | string | null
    metaDescription?: NullableStringFieldUpdateOperationsInput | string | null
    canonicalUrl?: NullableStringFieldUpdateOperationsInput | string | null
    robotsMeta?: NullableStringFieldUpdateOperationsInput | string | null
    xRobotsTag?: NullableStringFieldUpdateOperationsInput | string | null
    h1Tags?: CrawledPageUpdateh1TagsInput | string[]
    h2Count?: IntFieldUpdateOperationsInput | number
    wordCount?: IntFieldUpdateOperationsInput | number
    imagesTotal?: IntFieldUpdateOperationsInput | number
    imagesMissingAlt?: IntFieldUpdateOperationsInput | number
    internalLinks?: IntFieldUpdateOperationsInput | number
    externalLinks?: IntFieldUpdateOperationsInput | number
    hasViewport?: BoolFieldUpdateOperationsInput | boolean
    hasLangAttr?: BoolFieldUpdateOperationsInput | boolean
    jsonLdValid?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SEOIssueUpdateWithoutAuditInput = {
    id?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    affectedUrl?: StringFieldUpdateOperationsInput | string
    severity?: EnumIssueSeverityFieldUpdateOperationsInput | $Enums.IssueSeverity
    explanation?: StringFieldUpdateOperationsInput | string
    recommendation?: StringFieldUpdateOperationsInput | string
    isInconclusive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    crawledPage?: CrawledPageUpdateOneWithoutSeoIssuesNestedInput
  }

  export type SEOIssueUncheckedUpdateWithoutAuditInput = {
    id?: StringFieldUpdateOperationsInput | string
    crawledPageId?: NullableStringFieldUpdateOperationsInput | string | null
    category?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    affectedUrl?: StringFieldUpdateOperationsInput | string
    severity?: EnumIssueSeverityFieldUpdateOperationsInput | $Enums.IssueSeverity
    explanation?: StringFieldUpdateOperationsInput | string
    recommendation?: StringFieldUpdateOperationsInput | string
    isInconclusive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SEOIssueUncheckedUpdateManyWithoutAuditInput = {
    id?: StringFieldUpdateOperationsInput | string
    crawledPageId?: NullableStringFieldUpdateOperationsInput | string | null
    category?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    affectedUrl?: StringFieldUpdateOperationsInput | string
    severity?: EnumIssueSeverityFieldUpdateOperationsInput | $Enums.IssueSeverity
    explanation?: StringFieldUpdateOperationsInput | string
    recommendation?: StringFieldUpdateOperationsInput | string
    isInconclusive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BrokenLinkUpdateWithoutAuditInput = {
    id?: StringFieldUpdateOperationsInput | string
    sourceUrl?: StringFieldUpdateOperationsInput | string
    destinationUrl?: StringFieldUpdateOperationsInput | string
    anchorText?: NullableStringFieldUpdateOperationsInput | string | null
    statusCode?: NullableIntFieldUpdateOperationsInput | number | null
    errorReason?: NullableStringFieldUpdateOperationsInput | string | null
    linkType?: EnumLinkTypeFieldUpdateOperationsInput | $Enums.LinkType
    redirectCount?: IntFieldUpdateOperationsInput | number
    severity?: EnumIssueSeverityFieldUpdateOperationsInput | $Enums.IssueSeverity
    recommendation?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BrokenLinkUncheckedUpdateWithoutAuditInput = {
    id?: StringFieldUpdateOperationsInput | string
    sourceUrl?: StringFieldUpdateOperationsInput | string
    destinationUrl?: StringFieldUpdateOperationsInput | string
    anchorText?: NullableStringFieldUpdateOperationsInput | string | null
    statusCode?: NullableIntFieldUpdateOperationsInput | number | null
    errorReason?: NullableStringFieldUpdateOperationsInput | string | null
    linkType?: EnumLinkTypeFieldUpdateOperationsInput | $Enums.LinkType
    redirectCount?: IntFieldUpdateOperationsInput | number
    severity?: EnumIssueSeverityFieldUpdateOperationsInput | $Enums.IssueSeverity
    recommendation?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BrokenLinkUncheckedUpdateManyWithoutAuditInput = {
    id?: StringFieldUpdateOperationsInput | string
    sourceUrl?: StringFieldUpdateOperationsInput | string
    destinationUrl?: StringFieldUpdateOperationsInput | string
    anchorText?: NullableStringFieldUpdateOperationsInput | string | null
    statusCode?: NullableIntFieldUpdateOperationsInput | number | null
    errorReason?: NullableStringFieldUpdateOperationsInput | string | null
    linkType?: EnumLinkTypeFieldUpdateOperationsInput | $Enums.LinkType
    redirectCount?: IntFieldUpdateOperationsInput | number
    severity?: EnumIssueSeverityFieldUpdateOperationsInput | $Enums.IssueSeverity
    recommendation?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PerformanceResultUpdateWithoutAuditInput = {
    id?: StringFieldUpdateOperationsInput | string
    testedUrl?: StringFieldUpdateOperationsInput | string
    formFactor?: EnumDeviceFormFactorFieldUpdateOperationsInput | $Enums.DeviceFormFactor
    performanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    accessibilityScore?: NullableFloatFieldUpdateOperationsInput | number | null
    bestPracticesScore?: NullableFloatFieldUpdateOperationsInput | number | null
    seoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    fcpMs?: NullableFloatFieldUpdateOperationsInput | number | null
    lcpMs?: NullableFloatFieldUpdateOperationsInput | number | null
    speedIndexMs?: NullableFloatFieldUpdateOperationsInput | number | null
    tbtMs?: NullableFloatFieldUpdateOperationsInput | number | null
    cls?: NullableFloatFieldUpdateOperationsInput | number | null
    pageWeightBytes?: NullableIntFieldUpdateOperationsInput | number | null
    networkRequests?: NullableIntFieldUpdateOperationsInput | number | null
    opportunities?: NullableJsonNullValueInput | InputJsonValue
    diagnostics?: NullableJsonNullValueInput | InputJsonValue
    disclaimer?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PerformanceResultUncheckedUpdateWithoutAuditInput = {
    id?: StringFieldUpdateOperationsInput | string
    testedUrl?: StringFieldUpdateOperationsInput | string
    formFactor?: EnumDeviceFormFactorFieldUpdateOperationsInput | $Enums.DeviceFormFactor
    performanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    accessibilityScore?: NullableFloatFieldUpdateOperationsInput | number | null
    bestPracticesScore?: NullableFloatFieldUpdateOperationsInput | number | null
    seoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    fcpMs?: NullableFloatFieldUpdateOperationsInput | number | null
    lcpMs?: NullableFloatFieldUpdateOperationsInput | number | null
    speedIndexMs?: NullableFloatFieldUpdateOperationsInput | number | null
    tbtMs?: NullableFloatFieldUpdateOperationsInput | number | null
    cls?: NullableFloatFieldUpdateOperationsInput | number | null
    pageWeightBytes?: NullableIntFieldUpdateOperationsInput | number | null
    networkRequests?: NullableIntFieldUpdateOperationsInput | number | null
    opportunities?: NullableJsonNullValueInput | InputJsonValue
    diagnostics?: NullableJsonNullValueInput | InputJsonValue
    disclaimer?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PerformanceResultUncheckedUpdateManyWithoutAuditInput = {
    id?: StringFieldUpdateOperationsInput | string
    testedUrl?: StringFieldUpdateOperationsInput | string
    formFactor?: EnumDeviceFormFactorFieldUpdateOperationsInput | $Enums.DeviceFormFactor
    performanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    accessibilityScore?: NullableFloatFieldUpdateOperationsInput | number | null
    bestPracticesScore?: NullableFloatFieldUpdateOperationsInput | number | null
    seoScore?: NullableFloatFieldUpdateOperationsInput | number | null
    fcpMs?: NullableFloatFieldUpdateOperationsInput | number | null
    lcpMs?: NullableFloatFieldUpdateOperationsInput | number | null
    speedIndexMs?: NullableFloatFieldUpdateOperationsInput | number | null
    tbtMs?: NullableFloatFieldUpdateOperationsInput | number | null
    cls?: NullableFloatFieldUpdateOperationsInput | number | null
    pageWeightBytes?: NullableIntFieldUpdateOperationsInput | number | null
    networkRequests?: NullableIntFieldUpdateOperationsInput | number | null
    opportunities?: NullableJsonNullValueInput | InputJsonValue
    diagnostics?: NullableJsonNullValueInput | InputJsonValue
    disclaimer?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TechnicalSEOResultUpdateWithoutAuditInput = {
    id?: StringFieldUpdateOperationsInput | string
    checkKey?: StringFieldUpdateOperationsInput | string
    checkName?: StringFieldUpdateOperationsInput | string
    status?: EnumCheckStatusFieldUpdateOperationsInput | $Enums.CheckStatus
    details?: StringFieldUpdateOperationsInput | string
    explanation?: StringFieldUpdateOperationsInput | string
    recommendation?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TechnicalSEOResultUncheckedUpdateWithoutAuditInput = {
    id?: StringFieldUpdateOperationsInput | string
    checkKey?: StringFieldUpdateOperationsInput | string
    checkName?: StringFieldUpdateOperationsInput | string
    status?: EnumCheckStatusFieldUpdateOperationsInput | $Enums.CheckStatus
    details?: StringFieldUpdateOperationsInput | string
    explanation?: StringFieldUpdateOperationsInput | string
    recommendation?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TechnicalSEOResultUncheckedUpdateManyWithoutAuditInput = {
    id?: StringFieldUpdateOperationsInput | string
    checkKey?: StringFieldUpdateOperationsInput | string
    checkName?: StringFieldUpdateOperationsInput | string
    status?: EnumCheckStatusFieldUpdateOperationsInput | $Enums.CheckStatus
    details?: StringFieldUpdateOperationsInput | string
    explanation?: StringFieldUpdateOperationsInput | string
    recommendation?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AccessibilityIssueUpdateWithoutAuditInput = {
    id?: StringFieldUpdateOperationsInput | string
    testedUrl?: StringFieldUpdateOperationsInput | string
    ruleId?: StringFieldUpdateOperationsInput | string
    impact?: EnumIssueSeverityFieldUpdateOperationsInput | $Enums.IssueSeverity
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    affectedElements?: JsonNullValueInput | InputJsonValue
    nodesCount?: IntFieldUpdateOperationsInput | number
    recommendation?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AccessibilityIssueUncheckedUpdateWithoutAuditInput = {
    id?: StringFieldUpdateOperationsInput | string
    testedUrl?: StringFieldUpdateOperationsInput | string
    ruleId?: StringFieldUpdateOperationsInput | string
    impact?: EnumIssueSeverityFieldUpdateOperationsInput | $Enums.IssueSeverity
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    affectedElements?: JsonNullValueInput | InputJsonValue
    nodesCount?: IntFieldUpdateOperationsInput | number
    recommendation?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AccessibilityIssueUncheckedUpdateManyWithoutAuditInput = {
    id?: StringFieldUpdateOperationsInput | string
    testedUrl?: StringFieldUpdateOperationsInput | string
    ruleId?: StringFieldUpdateOperationsInput | string
    impact?: EnumIssueSeverityFieldUpdateOperationsInput | $Enums.IssueSeverity
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    affectedElements?: JsonNullValueInput | InputJsonValue
    nodesCount?: IntFieldUpdateOperationsInput | number
    recommendation?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SEOIssueCreateManyCrawledPageInput = {
    id?: string
    auditId: string
    category: string
    code: string
    title: string
    description: string
    affectedUrl: string
    severity: $Enums.IssueSeverity
    explanation: string
    recommendation: string
    isInconclusive?: boolean
    createdAt?: Date | string
  }

  export type SEOIssueUpdateWithoutCrawledPageInput = {
    id?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    affectedUrl?: StringFieldUpdateOperationsInput | string
    severity?: EnumIssueSeverityFieldUpdateOperationsInput | $Enums.IssueSeverity
    explanation?: StringFieldUpdateOperationsInput | string
    recommendation?: StringFieldUpdateOperationsInput | string
    isInconclusive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    audit?: AuditUpdateOneRequiredWithoutSeoIssuesNestedInput
  }

  export type SEOIssueUncheckedUpdateWithoutCrawledPageInput = {
    id?: StringFieldUpdateOperationsInput | string
    auditId?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    affectedUrl?: StringFieldUpdateOperationsInput | string
    severity?: EnumIssueSeverityFieldUpdateOperationsInput | $Enums.IssueSeverity
    explanation?: StringFieldUpdateOperationsInput | string
    recommendation?: StringFieldUpdateOperationsInput | string
    isInconclusive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SEOIssueUncheckedUpdateManyWithoutCrawledPageInput = {
    id?: StringFieldUpdateOperationsInput | string
    auditId?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    affectedUrl?: StringFieldUpdateOperationsInput | string
    severity?: EnumIssueSeverityFieldUpdateOperationsInput | $Enums.IssueSeverity
    explanation?: StringFieldUpdateOperationsInput | string
    recommendation?: StringFieldUpdateOperationsInput | string
    isInconclusive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}