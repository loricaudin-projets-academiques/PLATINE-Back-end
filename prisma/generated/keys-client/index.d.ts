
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
 * Model EncryptionKey
 * 
 */
export type EncryptionKey = $Result.DefaultSelection<Prisma.$EncryptionKeyPayload>
/**
 * Model KeyVersion
 * 
 */
export type KeyVersion = $Result.DefaultSelection<Prisma.$KeyVersionPayload>

/**
 * ##  Prisma Client ʲˢ
 * 
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more EncryptionKeys
 * const encryptionKeys = await prisma.encryptionKey.findMany()
 * ```
 *
 * 
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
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
   * // Fetch zero or more EncryptionKeys
   * const encryptionKeys = await prisma.encryptionKey.findMany()
   * ```
   *
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): void;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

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


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb, ExtArgs>

      /**
   * `prisma.encryptionKey`: Exposes CRUD operations for the **EncryptionKey** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more EncryptionKeys
    * const encryptionKeys = await prisma.encryptionKey.findMany()
    * ```
    */
  get encryptionKey(): Prisma.EncryptionKeyDelegate<ExtArgs>;

  /**
   * `prisma.keyVersion`: Exposes CRUD operations for the **KeyVersion** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more KeyVersions
    * const keyVersions = await prisma.keyVersion.findMany()
    * ```
    */
  get keyVersion(): Prisma.KeyVersionDelegate<ExtArgs>;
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
  export import NotFoundError = runtime.NotFoundError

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
   * Prisma Client JS version: 5.22.0
   * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion 

  /**
   * Utility Types
   */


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
      | {[P in keyof O as P extends K ? K : never]-?: O[P]} & O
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
    EncryptionKey: 'EncryptionKey',
    KeyVersion: 'KeyVersion'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb extends $Utils.Fn<{extArgs: $Extensions.InternalArgs, clientOptions: PrismaClientOptions }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], this['params']['clientOptions']>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, ClientOptions = {}> = {
    meta: {
      modelProps: "encryptionKey" | "keyVersion"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      EncryptionKey: {
        payload: Prisma.$EncryptionKeyPayload<ExtArgs>
        fields: Prisma.EncryptionKeyFieldRefs
        operations: {
          findUnique: {
            args: Prisma.EncryptionKeyFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EncryptionKeyPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.EncryptionKeyFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EncryptionKeyPayload>
          }
          findFirst: {
            args: Prisma.EncryptionKeyFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EncryptionKeyPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.EncryptionKeyFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EncryptionKeyPayload>
          }
          findMany: {
            args: Prisma.EncryptionKeyFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EncryptionKeyPayload>[]
          }
          create: {
            args: Prisma.EncryptionKeyCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EncryptionKeyPayload>
          }
          createMany: {
            args: Prisma.EncryptionKeyCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.EncryptionKeyCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EncryptionKeyPayload>[]
          }
          delete: {
            args: Prisma.EncryptionKeyDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EncryptionKeyPayload>
          }
          update: {
            args: Prisma.EncryptionKeyUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EncryptionKeyPayload>
          }
          deleteMany: {
            args: Prisma.EncryptionKeyDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.EncryptionKeyUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.EncryptionKeyUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EncryptionKeyPayload>
          }
          aggregate: {
            args: Prisma.EncryptionKeyAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateEncryptionKey>
          }
          groupBy: {
            args: Prisma.EncryptionKeyGroupByArgs<ExtArgs>
            result: $Utils.Optional<EncryptionKeyGroupByOutputType>[]
          }
          count: {
            args: Prisma.EncryptionKeyCountArgs<ExtArgs>
            result: $Utils.Optional<EncryptionKeyCountAggregateOutputType> | number
          }
        }
      }
      KeyVersion: {
        payload: Prisma.$KeyVersionPayload<ExtArgs>
        fields: Prisma.KeyVersionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.KeyVersionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KeyVersionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.KeyVersionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KeyVersionPayload>
          }
          findFirst: {
            args: Prisma.KeyVersionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KeyVersionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.KeyVersionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KeyVersionPayload>
          }
          findMany: {
            args: Prisma.KeyVersionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KeyVersionPayload>[]
          }
          create: {
            args: Prisma.KeyVersionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KeyVersionPayload>
          }
          createMany: {
            args: Prisma.KeyVersionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.KeyVersionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KeyVersionPayload>[]
          }
          delete: {
            args: Prisma.KeyVersionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KeyVersionPayload>
          }
          update: {
            args: Prisma.KeyVersionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KeyVersionPayload>
          }
          deleteMany: {
            args: Prisma.KeyVersionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.KeyVersionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.KeyVersionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KeyVersionPayload>
          }
          aggregate: {
            args: Prisma.KeyVersionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateKeyVersion>
          }
          groupBy: {
            args: Prisma.KeyVersionGroupByArgs<ExtArgs>
            result: $Utils.Optional<KeyVersionGroupByOutputType>[]
          }
          count: {
            args: Prisma.KeyVersionCountArgs<ExtArgs>
            result: $Utils.Optional<KeyVersionCountAggregateOutputType> | number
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
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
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
  }


  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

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

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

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
   * Count Type EncryptionKeyCountOutputType
   */

  export type EncryptionKeyCountOutputType = {
    keyVersions: number
  }

  export type EncryptionKeyCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    keyVersions?: boolean | EncryptionKeyCountOutputTypeCountKeyVersionsArgs
  }

  // Custom InputTypes
  /**
   * EncryptionKeyCountOutputType without action
   */
  export type EncryptionKeyCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EncryptionKeyCountOutputType
     */
    select?: EncryptionKeyCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * EncryptionKeyCountOutputType without action
   */
  export type EncryptionKeyCountOutputTypeCountKeyVersionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: KeyVersionWhereInput
  }


  /**
   * Models
   */

  /**
   * Model EncryptionKey
   */

  export type AggregateEncryptionKey = {
    _count: EncryptionKeyCountAggregateOutputType | null
    _min: EncryptionKeyMinAggregateOutputType | null
    _max: EncryptionKeyMaxAggregateOutputType | null
  }

  export type EncryptionKeyMinAggregateOutputType = {
    id: string | null
    currentKey: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type EncryptionKeyMaxAggregateOutputType = {
    id: string | null
    currentKey: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type EncryptionKeyCountAggregateOutputType = {
    id: number
    currentKey: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type EncryptionKeyMinAggregateInputType = {
    id?: true
    currentKey?: true
    createdAt?: true
    updatedAt?: true
  }

  export type EncryptionKeyMaxAggregateInputType = {
    id?: true
    currentKey?: true
    createdAt?: true
    updatedAt?: true
  }

  export type EncryptionKeyCountAggregateInputType = {
    id?: true
    currentKey?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type EncryptionKeyAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which EncryptionKey to aggregate.
     */
    where?: EncryptionKeyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EncryptionKeys to fetch.
     */
    orderBy?: EncryptionKeyOrderByWithRelationInput | EncryptionKeyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: EncryptionKeyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EncryptionKeys from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EncryptionKeys.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned EncryptionKeys
    **/
    _count?: true | EncryptionKeyCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: EncryptionKeyMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: EncryptionKeyMaxAggregateInputType
  }

  export type GetEncryptionKeyAggregateType<T extends EncryptionKeyAggregateArgs> = {
        [P in keyof T & keyof AggregateEncryptionKey]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateEncryptionKey[P]>
      : GetScalarType<T[P], AggregateEncryptionKey[P]>
  }




  export type EncryptionKeyGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EncryptionKeyWhereInput
    orderBy?: EncryptionKeyOrderByWithAggregationInput | EncryptionKeyOrderByWithAggregationInput[]
    by: EncryptionKeyScalarFieldEnum[] | EncryptionKeyScalarFieldEnum
    having?: EncryptionKeyScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: EncryptionKeyCountAggregateInputType | true
    _min?: EncryptionKeyMinAggregateInputType
    _max?: EncryptionKeyMaxAggregateInputType
  }

  export type EncryptionKeyGroupByOutputType = {
    id: string
    currentKey: string
    createdAt: Date
    updatedAt: Date
    _count: EncryptionKeyCountAggregateOutputType | null
    _min: EncryptionKeyMinAggregateOutputType | null
    _max: EncryptionKeyMaxAggregateOutputType | null
  }

  type GetEncryptionKeyGroupByPayload<T extends EncryptionKeyGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<EncryptionKeyGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof EncryptionKeyGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], EncryptionKeyGroupByOutputType[P]>
            : GetScalarType<T[P], EncryptionKeyGroupByOutputType[P]>
        }
      >
    >


  export type EncryptionKeySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    currentKey?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    keyVersions?: boolean | EncryptionKey$keyVersionsArgs<ExtArgs>
    _count?: boolean | EncryptionKeyCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["encryptionKey"]>

  export type EncryptionKeySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    currentKey?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["encryptionKey"]>

  export type EncryptionKeySelectScalar = {
    id?: boolean
    currentKey?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type EncryptionKeyInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    keyVersions?: boolean | EncryptionKey$keyVersionsArgs<ExtArgs>
    _count?: boolean | EncryptionKeyCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type EncryptionKeyIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $EncryptionKeyPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "EncryptionKey"
    objects: {
      keyVersions: Prisma.$KeyVersionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      currentKey: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["encryptionKey"]>
    composites: {}
  }

  type EncryptionKeyGetPayload<S extends boolean | null | undefined | EncryptionKeyDefaultArgs> = $Result.GetResult<Prisma.$EncryptionKeyPayload, S>

  type EncryptionKeyCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<EncryptionKeyFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: EncryptionKeyCountAggregateInputType | true
    }

  export interface EncryptionKeyDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['EncryptionKey'], meta: { name: 'EncryptionKey' } }
    /**
     * Find zero or one EncryptionKey that matches the filter.
     * @param {EncryptionKeyFindUniqueArgs} args - Arguments to find a EncryptionKey
     * @example
     * // Get one EncryptionKey
     * const encryptionKey = await prisma.encryptionKey.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends EncryptionKeyFindUniqueArgs>(args: SelectSubset<T, EncryptionKeyFindUniqueArgs<ExtArgs>>): Prisma__EncryptionKeyClient<$Result.GetResult<Prisma.$EncryptionKeyPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one EncryptionKey that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {EncryptionKeyFindUniqueOrThrowArgs} args - Arguments to find a EncryptionKey
     * @example
     * // Get one EncryptionKey
     * const encryptionKey = await prisma.encryptionKey.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends EncryptionKeyFindUniqueOrThrowArgs>(args: SelectSubset<T, EncryptionKeyFindUniqueOrThrowArgs<ExtArgs>>): Prisma__EncryptionKeyClient<$Result.GetResult<Prisma.$EncryptionKeyPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first EncryptionKey that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EncryptionKeyFindFirstArgs} args - Arguments to find a EncryptionKey
     * @example
     * // Get one EncryptionKey
     * const encryptionKey = await prisma.encryptionKey.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends EncryptionKeyFindFirstArgs>(args?: SelectSubset<T, EncryptionKeyFindFirstArgs<ExtArgs>>): Prisma__EncryptionKeyClient<$Result.GetResult<Prisma.$EncryptionKeyPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first EncryptionKey that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EncryptionKeyFindFirstOrThrowArgs} args - Arguments to find a EncryptionKey
     * @example
     * // Get one EncryptionKey
     * const encryptionKey = await prisma.encryptionKey.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends EncryptionKeyFindFirstOrThrowArgs>(args?: SelectSubset<T, EncryptionKeyFindFirstOrThrowArgs<ExtArgs>>): Prisma__EncryptionKeyClient<$Result.GetResult<Prisma.$EncryptionKeyPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more EncryptionKeys that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EncryptionKeyFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all EncryptionKeys
     * const encryptionKeys = await prisma.encryptionKey.findMany()
     * 
     * // Get first 10 EncryptionKeys
     * const encryptionKeys = await prisma.encryptionKey.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const encryptionKeyWithIdOnly = await prisma.encryptionKey.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends EncryptionKeyFindManyArgs>(args?: SelectSubset<T, EncryptionKeyFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EncryptionKeyPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a EncryptionKey.
     * @param {EncryptionKeyCreateArgs} args - Arguments to create a EncryptionKey.
     * @example
     * // Create one EncryptionKey
     * const EncryptionKey = await prisma.encryptionKey.create({
     *   data: {
     *     // ... data to create a EncryptionKey
     *   }
     * })
     * 
     */
    create<T extends EncryptionKeyCreateArgs>(args: SelectSubset<T, EncryptionKeyCreateArgs<ExtArgs>>): Prisma__EncryptionKeyClient<$Result.GetResult<Prisma.$EncryptionKeyPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many EncryptionKeys.
     * @param {EncryptionKeyCreateManyArgs} args - Arguments to create many EncryptionKeys.
     * @example
     * // Create many EncryptionKeys
     * const encryptionKey = await prisma.encryptionKey.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends EncryptionKeyCreateManyArgs>(args?: SelectSubset<T, EncryptionKeyCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many EncryptionKeys and returns the data saved in the database.
     * @param {EncryptionKeyCreateManyAndReturnArgs} args - Arguments to create many EncryptionKeys.
     * @example
     * // Create many EncryptionKeys
     * const encryptionKey = await prisma.encryptionKey.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many EncryptionKeys and only return the `id`
     * const encryptionKeyWithIdOnly = await prisma.encryptionKey.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends EncryptionKeyCreateManyAndReturnArgs>(args?: SelectSubset<T, EncryptionKeyCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EncryptionKeyPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a EncryptionKey.
     * @param {EncryptionKeyDeleteArgs} args - Arguments to delete one EncryptionKey.
     * @example
     * // Delete one EncryptionKey
     * const EncryptionKey = await prisma.encryptionKey.delete({
     *   where: {
     *     // ... filter to delete one EncryptionKey
     *   }
     * })
     * 
     */
    delete<T extends EncryptionKeyDeleteArgs>(args: SelectSubset<T, EncryptionKeyDeleteArgs<ExtArgs>>): Prisma__EncryptionKeyClient<$Result.GetResult<Prisma.$EncryptionKeyPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one EncryptionKey.
     * @param {EncryptionKeyUpdateArgs} args - Arguments to update one EncryptionKey.
     * @example
     * // Update one EncryptionKey
     * const encryptionKey = await prisma.encryptionKey.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends EncryptionKeyUpdateArgs>(args: SelectSubset<T, EncryptionKeyUpdateArgs<ExtArgs>>): Prisma__EncryptionKeyClient<$Result.GetResult<Prisma.$EncryptionKeyPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more EncryptionKeys.
     * @param {EncryptionKeyDeleteManyArgs} args - Arguments to filter EncryptionKeys to delete.
     * @example
     * // Delete a few EncryptionKeys
     * const { count } = await prisma.encryptionKey.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends EncryptionKeyDeleteManyArgs>(args?: SelectSubset<T, EncryptionKeyDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more EncryptionKeys.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EncryptionKeyUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many EncryptionKeys
     * const encryptionKey = await prisma.encryptionKey.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends EncryptionKeyUpdateManyArgs>(args: SelectSubset<T, EncryptionKeyUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one EncryptionKey.
     * @param {EncryptionKeyUpsertArgs} args - Arguments to update or create a EncryptionKey.
     * @example
     * // Update or create a EncryptionKey
     * const encryptionKey = await prisma.encryptionKey.upsert({
     *   create: {
     *     // ... data to create a EncryptionKey
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the EncryptionKey we want to update
     *   }
     * })
     */
    upsert<T extends EncryptionKeyUpsertArgs>(args: SelectSubset<T, EncryptionKeyUpsertArgs<ExtArgs>>): Prisma__EncryptionKeyClient<$Result.GetResult<Prisma.$EncryptionKeyPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of EncryptionKeys.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EncryptionKeyCountArgs} args - Arguments to filter EncryptionKeys to count.
     * @example
     * // Count the number of EncryptionKeys
     * const count = await prisma.encryptionKey.count({
     *   where: {
     *     // ... the filter for the EncryptionKeys we want to count
     *   }
     * })
    **/
    count<T extends EncryptionKeyCountArgs>(
      args?: Subset<T, EncryptionKeyCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], EncryptionKeyCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a EncryptionKey.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EncryptionKeyAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends EncryptionKeyAggregateArgs>(args: Subset<T, EncryptionKeyAggregateArgs>): Prisma.PrismaPromise<GetEncryptionKeyAggregateType<T>>

    /**
     * Group by EncryptionKey.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EncryptionKeyGroupByArgs} args - Group by arguments.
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
      T extends EncryptionKeyGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: EncryptionKeyGroupByArgs['orderBy'] }
        : { orderBy?: EncryptionKeyGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, EncryptionKeyGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEncryptionKeyGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the EncryptionKey model
   */
  readonly fields: EncryptionKeyFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for EncryptionKey.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__EncryptionKeyClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    keyVersions<T extends EncryptionKey$keyVersionsArgs<ExtArgs> = {}>(args?: Subset<T, EncryptionKey$keyVersionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KeyVersionPayload<ExtArgs>, T, "findMany"> | Null>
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
   * Fields of the EncryptionKey model
   */ 
  interface EncryptionKeyFieldRefs {
    readonly id: FieldRef<"EncryptionKey", 'String'>
    readonly currentKey: FieldRef<"EncryptionKey", 'String'>
    readonly createdAt: FieldRef<"EncryptionKey", 'DateTime'>
    readonly updatedAt: FieldRef<"EncryptionKey", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * EncryptionKey findUnique
   */
  export type EncryptionKeyFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EncryptionKey
     */
    select?: EncryptionKeySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EncryptionKeyInclude<ExtArgs> | null
    /**
     * Filter, which EncryptionKey to fetch.
     */
    where: EncryptionKeyWhereUniqueInput
  }

  /**
   * EncryptionKey findUniqueOrThrow
   */
  export type EncryptionKeyFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EncryptionKey
     */
    select?: EncryptionKeySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EncryptionKeyInclude<ExtArgs> | null
    /**
     * Filter, which EncryptionKey to fetch.
     */
    where: EncryptionKeyWhereUniqueInput
  }

  /**
   * EncryptionKey findFirst
   */
  export type EncryptionKeyFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EncryptionKey
     */
    select?: EncryptionKeySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EncryptionKeyInclude<ExtArgs> | null
    /**
     * Filter, which EncryptionKey to fetch.
     */
    where?: EncryptionKeyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EncryptionKeys to fetch.
     */
    orderBy?: EncryptionKeyOrderByWithRelationInput | EncryptionKeyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for EncryptionKeys.
     */
    cursor?: EncryptionKeyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EncryptionKeys from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EncryptionKeys.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of EncryptionKeys.
     */
    distinct?: EncryptionKeyScalarFieldEnum | EncryptionKeyScalarFieldEnum[]
  }

  /**
   * EncryptionKey findFirstOrThrow
   */
  export type EncryptionKeyFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EncryptionKey
     */
    select?: EncryptionKeySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EncryptionKeyInclude<ExtArgs> | null
    /**
     * Filter, which EncryptionKey to fetch.
     */
    where?: EncryptionKeyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EncryptionKeys to fetch.
     */
    orderBy?: EncryptionKeyOrderByWithRelationInput | EncryptionKeyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for EncryptionKeys.
     */
    cursor?: EncryptionKeyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EncryptionKeys from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EncryptionKeys.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of EncryptionKeys.
     */
    distinct?: EncryptionKeyScalarFieldEnum | EncryptionKeyScalarFieldEnum[]
  }

  /**
   * EncryptionKey findMany
   */
  export type EncryptionKeyFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EncryptionKey
     */
    select?: EncryptionKeySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EncryptionKeyInclude<ExtArgs> | null
    /**
     * Filter, which EncryptionKeys to fetch.
     */
    where?: EncryptionKeyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EncryptionKeys to fetch.
     */
    orderBy?: EncryptionKeyOrderByWithRelationInput | EncryptionKeyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing EncryptionKeys.
     */
    cursor?: EncryptionKeyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EncryptionKeys from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EncryptionKeys.
     */
    skip?: number
    distinct?: EncryptionKeyScalarFieldEnum | EncryptionKeyScalarFieldEnum[]
  }

  /**
   * EncryptionKey create
   */
  export type EncryptionKeyCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EncryptionKey
     */
    select?: EncryptionKeySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EncryptionKeyInclude<ExtArgs> | null
    /**
     * The data needed to create a EncryptionKey.
     */
    data: XOR<EncryptionKeyCreateInput, EncryptionKeyUncheckedCreateInput>
  }

  /**
   * EncryptionKey createMany
   */
  export type EncryptionKeyCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many EncryptionKeys.
     */
    data: EncryptionKeyCreateManyInput | EncryptionKeyCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * EncryptionKey createManyAndReturn
   */
  export type EncryptionKeyCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EncryptionKey
     */
    select?: EncryptionKeySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many EncryptionKeys.
     */
    data: EncryptionKeyCreateManyInput | EncryptionKeyCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * EncryptionKey update
   */
  export type EncryptionKeyUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EncryptionKey
     */
    select?: EncryptionKeySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EncryptionKeyInclude<ExtArgs> | null
    /**
     * The data needed to update a EncryptionKey.
     */
    data: XOR<EncryptionKeyUpdateInput, EncryptionKeyUncheckedUpdateInput>
    /**
     * Choose, which EncryptionKey to update.
     */
    where: EncryptionKeyWhereUniqueInput
  }

  /**
   * EncryptionKey updateMany
   */
  export type EncryptionKeyUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update EncryptionKeys.
     */
    data: XOR<EncryptionKeyUpdateManyMutationInput, EncryptionKeyUncheckedUpdateManyInput>
    /**
     * Filter which EncryptionKeys to update
     */
    where?: EncryptionKeyWhereInput
  }

  /**
   * EncryptionKey upsert
   */
  export type EncryptionKeyUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EncryptionKey
     */
    select?: EncryptionKeySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EncryptionKeyInclude<ExtArgs> | null
    /**
     * The filter to search for the EncryptionKey to update in case it exists.
     */
    where: EncryptionKeyWhereUniqueInput
    /**
     * In case the EncryptionKey found by the `where` argument doesn't exist, create a new EncryptionKey with this data.
     */
    create: XOR<EncryptionKeyCreateInput, EncryptionKeyUncheckedCreateInput>
    /**
     * In case the EncryptionKey was found with the provided `where` argument, update it with this data.
     */
    update: XOR<EncryptionKeyUpdateInput, EncryptionKeyUncheckedUpdateInput>
  }

  /**
   * EncryptionKey delete
   */
  export type EncryptionKeyDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EncryptionKey
     */
    select?: EncryptionKeySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EncryptionKeyInclude<ExtArgs> | null
    /**
     * Filter which EncryptionKey to delete.
     */
    where: EncryptionKeyWhereUniqueInput
  }

  /**
   * EncryptionKey deleteMany
   */
  export type EncryptionKeyDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which EncryptionKeys to delete
     */
    where?: EncryptionKeyWhereInput
  }

  /**
   * EncryptionKey.keyVersions
   */
  export type EncryptionKey$keyVersionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KeyVersion
     */
    select?: KeyVersionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KeyVersionInclude<ExtArgs> | null
    where?: KeyVersionWhereInput
    orderBy?: KeyVersionOrderByWithRelationInput | KeyVersionOrderByWithRelationInput[]
    cursor?: KeyVersionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: KeyVersionScalarFieldEnum | KeyVersionScalarFieldEnum[]
  }

  /**
   * EncryptionKey without action
   */
  export type EncryptionKeyDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EncryptionKey
     */
    select?: EncryptionKeySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EncryptionKeyInclude<ExtArgs> | null
  }


  /**
   * Model KeyVersion
   */

  export type AggregateKeyVersion = {
    _count: KeyVersionCountAggregateOutputType | null
    _avg: KeyVersionAvgAggregateOutputType | null
    _sum: KeyVersionSumAggregateOutputType | null
    _min: KeyVersionMinAggregateOutputType | null
    _max: KeyVersionMaxAggregateOutputType | null
  }

  export type KeyVersionAvgAggregateOutputType = {
    version: number | null
  }

  export type KeyVersionSumAggregateOutputType = {
    version: number | null
  }

  export type KeyVersionMinAggregateOutputType = {
    id: string | null
    keyId: string | null
    version: number | null
    key: string | null
    active: boolean | null
    createdAt: Date | null
  }

  export type KeyVersionMaxAggregateOutputType = {
    id: string | null
    keyId: string | null
    version: number | null
    key: string | null
    active: boolean | null
    createdAt: Date | null
  }

  export type KeyVersionCountAggregateOutputType = {
    id: number
    keyId: number
    version: number
    key: number
    active: number
    createdAt: number
    _all: number
  }


  export type KeyVersionAvgAggregateInputType = {
    version?: true
  }

  export type KeyVersionSumAggregateInputType = {
    version?: true
  }

  export type KeyVersionMinAggregateInputType = {
    id?: true
    keyId?: true
    version?: true
    key?: true
    active?: true
    createdAt?: true
  }

  export type KeyVersionMaxAggregateInputType = {
    id?: true
    keyId?: true
    version?: true
    key?: true
    active?: true
    createdAt?: true
  }

  export type KeyVersionCountAggregateInputType = {
    id?: true
    keyId?: true
    version?: true
    key?: true
    active?: true
    createdAt?: true
    _all?: true
  }

  export type KeyVersionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which KeyVersion to aggregate.
     */
    where?: KeyVersionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of KeyVersions to fetch.
     */
    orderBy?: KeyVersionOrderByWithRelationInput | KeyVersionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: KeyVersionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` KeyVersions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` KeyVersions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned KeyVersions
    **/
    _count?: true | KeyVersionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: KeyVersionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: KeyVersionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: KeyVersionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: KeyVersionMaxAggregateInputType
  }

  export type GetKeyVersionAggregateType<T extends KeyVersionAggregateArgs> = {
        [P in keyof T & keyof AggregateKeyVersion]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateKeyVersion[P]>
      : GetScalarType<T[P], AggregateKeyVersion[P]>
  }




  export type KeyVersionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: KeyVersionWhereInput
    orderBy?: KeyVersionOrderByWithAggregationInput | KeyVersionOrderByWithAggregationInput[]
    by: KeyVersionScalarFieldEnum[] | KeyVersionScalarFieldEnum
    having?: KeyVersionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: KeyVersionCountAggregateInputType | true
    _avg?: KeyVersionAvgAggregateInputType
    _sum?: KeyVersionSumAggregateInputType
    _min?: KeyVersionMinAggregateInputType
    _max?: KeyVersionMaxAggregateInputType
  }

  export type KeyVersionGroupByOutputType = {
    id: string
    keyId: string
    version: number
    key: string
    active: boolean
    createdAt: Date
    _count: KeyVersionCountAggregateOutputType | null
    _avg: KeyVersionAvgAggregateOutputType | null
    _sum: KeyVersionSumAggregateOutputType | null
    _min: KeyVersionMinAggregateOutputType | null
    _max: KeyVersionMaxAggregateOutputType | null
  }

  type GetKeyVersionGroupByPayload<T extends KeyVersionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<KeyVersionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof KeyVersionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], KeyVersionGroupByOutputType[P]>
            : GetScalarType<T[P], KeyVersionGroupByOutputType[P]>
        }
      >
    >


  export type KeyVersionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    keyId?: boolean
    version?: boolean
    key?: boolean
    active?: boolean
    createdAt?: boolean
    encryptionKey?: boolean | EncryptionKeyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["keyVersion"]>

  export type KeyVersionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    keyId?: boolean
    version?: boolean
    key?: boolean
    active?: boolean
    createdAt?: boolean
    encryptionKey?: boolean | EncryptionKeyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["keyVersion"]>

  export type KeyVersionSelectScalar = {
    id?: boolean
    keyId?: boolean
    version?: boolean
    key?: boolean
    active?: boolean
    createdAt?: boolean
  }

  export type KeyVersionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    encryptionKey?: boolean | EncryptionKeyDefaultArgs<ExtArgs>
  }
  export type KeyVersionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    encryptionKey?: boolean | EncryptionKeyDefaultArgs<ExtArgs>
  }

  export type $KeyVersionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "KeyVersion"
    objects: {
      encryptionKey: Prisma.$EncryptionKeyPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      keyId: string
      version: number
      key: string
      active: boolean
      createdAt: Date
    }, ExtArgs["result"]["keyVersion"]>
    composites: {}
  }

  type KeyVersionGetPayload<S extends boolean | null | undefined | KeyVersionDefaultArgs> = $Result.GetResult<Prisma.$KeyVersionPayload, S>

  type KeyVersionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<KeyVersionFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: KeyVersionCountAggregateInputType | true
    }

  export interface KeyVersionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['KeyVersion'], meta: { name: 'KeyVersion' } }
    /**
     * Find zero or one KeyVersion that matches the filter.
     * @param {KeyVersionFindUniqueArgs} args - Arguments to find a KeyVersion
     * @example
     * // Get one KeyVersion
     * const keyVersion = await prisma.keyVersion.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends KeyVersionFindUniqueArgs>(args: SelectSubset<T, KeyVersionFindUniqueArgs<ExtArgs>>): Prisma__KeyVersionClient<$Result.GetResult<Prisma.$KeyVersionPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one KeyVersion that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {KeyVersionFindUniqueOrThrowArgs} args - Arguments to find a KeyVersion
     * @example
     * // Get one KeyVersion
     * const keyVersion = await prisma.keyVersion.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends KeyVersionFindUniqueOrThrowArgs>(args: SelectSubset<T, KeyVersionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__KeyVersionClient<$Result.GetResult<Prisma.$KeyVersionPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first KeyVersion that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KeyVersionFindFirstArgs} args - Arguments to find a KeyVersion
     * @example
     * // Get one KeyVersion
     * const keyVersion = await prisma.keyVersion.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends KeyVersionFindFirstArgs>(args?: SelectSubset<T, KeyVersionFindFirstArgs<ExtArgs>>): Prisma__KeyVersionClient<$Result.GetResult<Prisma.$KeyVersionPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first KeyVersion that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KeyVersionFindFirstOrThrowArgs} args - Arguments to find a KeyVersion
     * @example
     * // Get one KeyVersion
     * const keyVersion = await prisma.keyVersion.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends KeyVersionFindFirstOrThrowArgs>(args?: SelectSubset<T, KeyVersionFindFirstOrThrowArgs<ExtArgs>>): Prisma__KeyVersionClient<$Result.GetResult<Prisma.$KeyVersionPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more KeyVersions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KeyVersionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all KeyVersions
     * const keyVersions = await prisma.keyVersion.findMany()
     * 
     * // Get first 10 KeyVersions
     * const keyVersions = await prisma.keyVersion.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const keyVersionWithIdOnly = await prisma.keyVersion.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends KeyVersionFindManyArgs>(args?: SelectSubset<T, KeyVersionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KeyVersionPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a KeyVersion.
     * @param {KeyVersionCreateArgs} args - Arguments to create a KeyVersion.
     * @example
     * // Create one KeyVersion
     * const KeyVersion = await prisma.keyVersion.create({
     *   data: {
     *     // ... data to create a KeyVersion
     *   }
     * })
     * 
     */
    create<T extends KeyVersionCreateArgs>(args: SelectSubset<T, KeyVersionCreateArgs<ExtArgs>>): Prisma__KeyVersionClient<$Result.GetResult<Prisma.$KeyVersionPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many KeyVersions.
     * @param {KeyVersionCreateManyArgs} args - Arguments to create many KeyVersions.
     * @example
     * // Create many KeyVersions
     * const keyVersion = await prisma.keyVersion.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends KeyVersionCreateManyArgs>(args?: SelectSubset<T, KeyVersionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many KeyVersions and returns the data saved in the database.
     * @param {KeyVersionCreateManyAndReturnArgs} args - Arguments to create many KeyVersions.
     * @example
     * // Create many KeyVersions
     * const keyVersion = await prisma.keyVersion.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many KeyVersions and only return the `id`
     * const keyVersionWithIdOnly = await prisma.keyVersion.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends KeyVersionCreateManyAndReturnArgs>(args?: SelectSubset<T, KeyVersionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KeyVersionPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a KeyVersion.
     * @param {KeyVersionDeleteArgs} args - Arguments to delete one KeyVersion.
     * @example
     * // Delete one KeyVersion
     * const KeyVersion = await prisma.keyVersion.delete({
     *   where: {
     *     // ... filter to delete one KeyVersion
     *   }
     * })
     * 
     */
    delete<T extends KeyVersionDeleteArgs>(args: SelectSubset<T, KeyVersionDeleteArgs<ExtArgs>>): Prisma__KeyVersionClient<$Result.GetResult<Prisma.$KeyVersionPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one KeyVersion.
     * @param {KeyVersionUpdateArgs} args - Arguments to update one KeyVersion.
     * @example
     * // Update one KeyVersion
     * const keyVersion = await prisma.keyVersion.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends KeyVersionUpdateArgs>(args: SelectSubset<T, KeyVersionUpdateArgs<ExtArgs>>): Prisma__KeyVersionClient<$Result.GetResult<Prisma.$KeyVersionPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more KeyVersions.
     * @param {KeyVersionDeleteManyArgs} args - Arguments to filter KeyVersions to delete.
     * @example
     * // Delete a few KeyVersions
     * const { count } = await prisma.keyVersion.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends KeyVersionDeleteManyArgs>(args?: SelectSubset<T, KeyVersionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more KeyVersions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KeyVersionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many KeyVersions
     * const keyVersion = await prisma.keyVersion.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends KeyVersionUpdateManyArgs>(args: SelectSubset<T, KeyVersionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one KeyVersion.
     * @param {KeyVersionUpsertArgs} args - Arguments to update or create a KeyVersion.
     * @example
     * // Update or create a KeyVersion
     * const keyVersion = await prisma.keyVersion.upsert({
     *   create: {
     *     // ... data to create a KeyVersion
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the KeyVersion we want to update
     *   }
     * })
     */
    upsert<T extends KeyVersionUpsertArgs>(args: SelectSubset<T, KeyVersionUpsertArgs<ExtArgs>>): Prisma__KeyVersionClient<$Result.GetResult<Prisma.$KeyVersionPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of KeyVersions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KeyVersionCountArgs} args - Arguments to filter KeyVersions to count.
     * @example
     * // Count the number of KeyVersions
     * const count = await prisma.keyVersion.count({
     *   where: {
     *     // ... the filter for the KeyVersions we want to count
     *   }
     * })
    **/
    count<T extends KeyVersionCountArgs>(
      args?: Subset<T, KeyVersionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], KeyVersionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a KeyVersion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KeyVersionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends KeyVersionAggregateArgs>(args: Subset<T, KeyVersionAggregateArgs>): Prisma.PrismaPromise<GetKeyVersionAggregateType<T>>

    /**
     * Group by KeyVersion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KeyVersionGroupByArgs} args - Group by arguments.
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
      T extends KeyVersionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: KeyVersionGroupByArgs['orderBy'] }
        : { orderBy?: KeyVersionGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, KeyVersionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetKeyVersionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the KeyVersion model
   */
  readonly fields: KeyVersionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for KeyVersion.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__KeyVersionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    encryptionKey<T extends EncryptionKeyDefaultArgs<ExtArgs> = {}>(args?: Subset<T, EncryptionKeyDefaultArgs<ExtArgs>>): Prisma__EncryptionKeyClient<$Result.GetResult<Prisma.$EncryptionKeyPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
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
   * Fields of the KeyVersion model
   */ 
  interface KeyVersionFieldRefs {
    readonly id: FieldRef<"KeyVersion", 'String'>
    readonly keyId: FieldRef<"KeyVersion", 'String'>
    readonly version: FieldRef<"KeyVersion", 'Int'>
    readonly key: FieldRef<"KeyVersion", 'String'>
    readonly active: FieldRef<"KeyVersion", 'Boolean'>
    readonly createdAt: FieldRef<"KeyVersion", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * KeyVersion findUnique
   */
  export type KeyVersionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KeyVersion
     */
    select?: KeyVersionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KeyVersionInclude<ExtArgs> | null
    /**
     * Filter, which KeyVersion to fetch.
     */
    where: KeyVersionWhereUniqueInput
  }

  /**
   * KeyVersion findUniqueOrThrow
   */
  export type KeyVersionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KeyVersion
     */
    select?: KeyVersionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KeyVersionInclude<ExtArgs> | null
    /**
     * Filter, which KeyVersion to fetch.
     */
    where: KeyVersionWhereUniqueInput
  }

  /**
   * KeyVersion findFirst
   */
  export type KeyVersionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KeyVersion
     */
    select?: KeyVersionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KeyVersionInclude<ExtArgs> | null
    /**
     * Filter, which KeyVersion to fetch.
     */
    where?: KeyVersionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of KeyVersions to fetch.
     */
    orderBy?: KeyVersionOrderByWithRelationInput | KeyVersionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for KeyVersions.
     */
    cursor?: KeyVersionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` KeyVersions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` KeyVersions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of KeyVersions.
     */
    distinct?: KeyVersionScalarFieldEnum | KeyVersionScalarFieldEnum[]
  }

  /**
   * KeyVersion findFirstOrThrow
   */
  export type KeyVersionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KeyVersion
     */
    select?: KeyVersionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KeyVersionInclude<ExtArgs> | null
    /**
     * Filter, which KeyVersion to fetch.
     */
    where?: KeyVersionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of KeyVersions to fetch.
     */
    orderBy?: KeyVersionOrderByWithRelationInput | KeyVersionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for KeyVersions.
     */
    cursor?: KeyVersionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` KeyVersions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` KeyVersions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of KeyVersions.
     */
    distinct?: KeyVersionScalarFieldEnum | KeyVersionScalarFieldEnum[]
  }

  /**
   * KeyVersion findMany
   */
  export type KeyVersionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KeyVersion
     */
    select?: KeyVersionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KeyVersionInclude<ExtArgs> | null
    /**
     * Filter, which KeyVersions to fetch.
     */
    where?: KeyVersionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of KeyVersions to fetch.
     */
    orderBy?: KeyVersionOrderByWithRelationInput | KeyVersionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing KeyVersions.
     */
    cursor?: KeyVersionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` KeyVersions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` KeyVersions.
     */
    skip?: number
    distinct?: KeyVersionScalarFieldEnum | KeyVersionScalarFieldEnum[]
  }

  /**
   * KeyVersion create
   */
  export type KeyVersionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KeyVersion
     */
    select?: KeyVersionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KeyVersionInclude<ExtArgs> | null
    /**
     * The data needed to create a KeyVersion.
     */
    data: XOR<KeyVersionCreateInput, KeyVersionUncheckedCreateInput>
  }

  /**
   * KeyVersion createMany
   */
  export type KeyVersionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many KeyVersions.
     */
    data: KeyVersionCreateManyInput | KeyVersionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * KeyVersion createManyAndReturn
   */
  export type KeyVersionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KeyVersion
     */
    select?: KeyVersionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many KeyVersions.
     */
    data: KeyVersionCreateManyInput | KeyVersionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KeyVersionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * KeyVersion update
   */
  export type KeyVersionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KeyVersion
     */
    select?: KeyVersionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KeyVersionInclude<ExtArgs> | null
    /**
     * The data needed to update a KeyVersion.
     */
    data: XOR<KeyVersionUpdateInput, KeyVersionUncheckedUpdateInput>
    /**
     * Choose, which KeyVersion to update.
     */
    where: KeyVersionWhereUniqueInput
  }

  /**
   * KeyVersion updateMany
   */
  export type KeyVersionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update KeyVersions.
     */
    data: XOR<KeyVersionUpdateManyMutationInput, KeyVersionUncheckedUpdateManyInput>
    /**
     * Filter which KeyVersions to update
     */
    where?: KeyVersionWhereInput
  }

  /**
   * KeyVersion upsert
   */
  export type KeyVersionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KeyVersion
     */
    select?: KeyVersionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KeyVersionInclude<ExtArgs> | null
    /**
     * The filter to search for the KeyVersion to update in case it exists.
     */
    where: KeyVersionWhereUniqueInput
    /**
     * In case the KeyVersion found by the `where` argument doesn't exist, create a new KeyVersion with this data.
     */
    create: XOR<KeyVersionCreateInput, KeyVersionUncheckedCreateInput>
    /**
     * In case the KeyVersion was found with the provided `where` argument, update it with this data.
     */
    update: XOR<KeyVersionUpdateInput, KeyVersionUncheckedUpdateInput>
  }

  /**
   * KeyVersion delete
   */
  export type KeyVersionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KeyVersion
     */
    select?: KeyVersionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KeyVersionInclude<ExtArgs> | null
    /**
     * Filter which KeyVersion to delete.
     */
    where: KeyVersionWhereUniqueInput
  }

  /**
   * KeyVersion deleteMany
   */
  export type KeyVersionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which KeyVersions to delete
     */
    where?: KeyVersionWhereInput
  }

  /**
   * KeyVersion without action
   */
  export type KeyVersionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KeyVersion
     */
    select?: KeyVersionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KeyVersionInclude<ExtArgs> | null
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


  export const EncryptionKeyScalarFieldEnum: {
    id: 'id',
    currentKey: 'currentKey',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type EncryptionKeyScalarFieldEnum = (typeof EncryptionKeyScalarFieldEnum)[keyof typeof EncryptionKeyScalarFieldEnum]


  export const KeyVersionScalarFieldEnum: {
    id: 'id',
    keyId: 'keyId',
    version: 'version',
    key: 'key',
    active: 'active',
    createdAt: 'createdAt'
  };

  export type KeyVersionScalarFieldEnum = (typeof KeyVersionScalarFieldEnum)[keyof typeof KeyVersionScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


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
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type EncryptionKeyWhereInput = {
    AND?: EncryptionKeyWhereInput | EncryptionKeyWhereInput[]
    OR?: EncryptionKeyWhereInput[]
    NOT?: EncryptionKeyWhereInput | EncryptionKeyWhereInput[]
    id?: StringFilter<"EncryptionKey"> | string
    currentKey?: StringFilter<"EncryptionKey"> | string
    createdAt?: DateTimeFilter<"EncryptionKey"> | Date | string
    updatedAt?: DateTimeFilter<"EncryptionKey"> | Date | string
    keyVersions?: KeyVersionListRelationFilter
  }

  export type EncryptionKeyOrderByWithRelationInput = {
    id?: SortOrder
    currentKey?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    keyVersions?: KeyVersionOrderByRelationAggregateInput
  }

  export type EncryptionKeyWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: EncryptionKeyWhereInput | EncryptionKeyWhereInput[]
    OR?: EncryptionKeyWhereInput[]
    NOT?: EncryptionKeyWhereInput | EncryptionKeyWhereInput[]
    currentKey?: StringFilter<"EncryptionKey"> | string
    createdAt?: DateTimeFilter<"EncryptionKey"> | Date | string
    updatedAt?: DateTimeFilter<"EncryptionKey"> | Date | string
    keyVersions?: KeyVersionListRelationFilter
  }, "id">

  export type EncryptionKeyOrderByWithAggregationInput = {
    id?: SortOrder
    currentKey?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: EncryptionKeyCountOrderByAggregateInput
    _max?: EncryptionKeyMaxOrderByAggregateInput
    _min?: EncryptionKeyMinOrderByAggregateInput
  }

  export type EncryptionKeyScalarWhereWithAggregatesInput = {
    AND?: EncryptionKeyScalarWhereWithAggregatesInput | EncryptionKeyScalarWhereWithAggregatesInput[]
    OR?: EncryptionKeyScalarWhereWithAggregatesInput[]
    NOT?: EncryptionKeyScalarWhereWithAggregatesInput | EncryptionKeyScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"EncryptionKey"> | string
    currentKey?: StringWithAggregatesFilter<"EncryptionKey"> | string
    createdAt?: DateTimeWithAggregatesFilter<"EncryptionKey"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"EncryptionKey"> | Date | string
  }

  export type KeyVersionWhereInput = {
    AND?: KeyVersionWhereInput | KeyVersionWhereInput[]
    OR?: KeyVersionWhereInput[]
    NOT?: KeyVersionWhereInput | KeyVersionWhereInput[]
    id?: StringFilter<"KeyVersion"> | string
    keyId?: StringFilter<"KeyVersion"> | string
    version?: IntFilter<"KeyVersion"> | number
    key?: StringFilter<"KeyVersion"> | string
    active?: BoolFilter<"KeyVersion"> | boolean
    createdAt?: DateTimeFilter<"KeyVersion"> | Date | string
    encryptionKey?: XOR<EncryptionKeyRelationFilter, EncryptionKeyWhereInput>
  }

  export type KeyVersionOrderByWithRelationInput = {
    id?: SortOrder
    keyId?: SortOrder
    version?: SortOrder
    key?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
    encryptionKey?: EncryptionKeyOrderByWithRelationInput
  }

  export type KeyVersionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    keyId_version?: KeyVersionKeyIdVersionCompoundUniqueInput
    AND?: KeyVersionWhereInput | KeyVersionWhereInput[]
    OR?: KeyVersionWhereInput[]
    NOT?: KeyVersionWhereInput | KeyVersionWhereInput[]
    keyId?: StringFilter<"KeyVersion"> | string
    version?: IntFilter<"KeyVersion"> | number
    key?: StringFilter<"KeyVersion"> | string
    active?: BoolFilter<"KeyVersion"> | boolean
    createdAt?: DateTimeFilter<"KeyVersion"> | Date | string
    encryptionKey?: XOR<EncryptionKeyRelationFilter, EncryptionKeyWhereInput>
  }, "id" | "keyId_version">

  export type KeyVersionOrderByWithAggregationInput = {
    id?: SortOrder
    keyId?: SortOrder
    version?: SortOrder
    key?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
    _count?: KeyVersionCountOrderByAggregateInput
    _avg?: KeyVersionAvgOrderByAggregateInput
    _max?: KeyVersionMaxOrderByAggregateInput
    _min?: KeyVersionMinOrderByAggregateInput
    _sum?: KeyVersionSumOrderByAggregateInput
  }

  export type KeyVersionScalarWhereWithAggregatesInput = {
    AND?: KeyVersionScalarWhereWithAggregatesInput | KeyVersionScalarWhereWithAggregatesInput[]
    OR?: KeyVersionScalarWhereWithAggregatesInput[]
    NOT?: KeyVersionScalarWhereWithAggregatesInput | KeyVersionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"KeyVersion"> | string
    keyId?: StringWithAggregatesFilter<"KeyVersion"> | string
    version?: IntWithAggregatesFilter<"KeyVersion"> | number
    key?: StringWithAggregatesFilter<"KeyVersion"> | string
    active?: BoolWithAggregatesFilter<"KeyVersion"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"KeyVersion"> | Date | string
  }

  export type EncryptionKeyCreateInput = {
    id?: string
    currentKey: string
    createdAt?: Date | string
    updatedAt?: Date | string
    keyVersions?: KeyVersionCreateNestedManyWithoutEncryptionKeyInput
  }

  export type EncryptionKeyUncheckedCreateInput = {
    id?: string
    currentKey: string
    createdAt?: Date | string
    updatedAt?: Date | string
    keyVersions?: KeyVersionUncheckedCreateNestedManyWithoutEncryptionKeyInput
  }

  export type EncryptionKeyUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    currentKey?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    keyVersions?: KeyVersionUpdateManyWithoutEncryptionKeyNestedInput
  }

  export type EncryptionKeyUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    currentKey?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    keyVersions?: KeyVersionUncheckedUpdateManyWithoutEncryptionKeyNestedInput
  }

  export type EncryptionKeyCreateManyInput = {
    id?: string
    currentKey: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type EncryptionKeyUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    currentKey?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EncryptionKeyUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    currentKey?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KeyVersionCreateInput = {
    id?: string
    version: number
    key: string
    active?: boolean
    createdAt?: Date | string
    encryptionKey: EncryptionKeyCreateNestedOneWithoutKeyVersionsInput
  }

  export type KeyVersionUncheckedCreateInput = {
    id?: string
    keyId: string
    version: number
    key: string
    active?: boolean
    createdAt?: Date | string
  }

  export type KeyVersionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    key?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    encryptionKey?: EncryptionKeyUpdateOneRequiredWithoutKeyVersionsNestedInput
  }

  export type KeyVersionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    keyId?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    key?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KeyVersionCreateManyInput = {
    id?: string
    keyId: string
    version: number
    key: string
    active?: boolean
    createdAt?: Date | string
  }

  export type KeyVersionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    key?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KeyVersionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    keyId?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    key?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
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

  export type KeyVersionListRelationFilter = {
    every?: KeyVersionWhereInput
    some?: KeyVersionWhereInput
    none?: KeyVersionWhereInput
  }

  export type KeyVersionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type EncryptionKeyCountOrderByAggregateInput = {
    id?: SortOrder
    currentKey?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type EncryptionKeyMaxOrderByAggregateInput = {
    id?: SortOrder
    currentKey?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type EncryptionKeyMinOrderByAggregateInput = {
    id?: SortOrder
    currentKey?: SortOrder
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

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type EncryptionKeyRelationFilter = {
    is?: EncryptionKeyWhereInput
    isNot?: EncryptionKeyWhereInput
  }

  export type KeyVersionKeyIdVersionCompoundUniqueInput = {
    keyId: string
    version: number
  }

  export type KeyVersionCountOrderByAggregateInput = {
    id?: SortOrder
    keyId?: SortOrder
    version?: SortOrder
    key?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
  }

  export type KeyVersionAvgOrderByAggregateInput = {
    version?: SortOrder
  }

  export type KeyVersionMaxOrderByAggregateInput = {
    id?: SortOrder
    keyId?: SortOrder
    version?: SortOrder
    key?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
  }

  export type KeyVersionMinOrderByAggregateInput = {
    id?: SortOrder
    keyId?: SortOrder
    version?: SortOrder
    key?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
  }

  export type KeyVersionSumOrderByAggregateInput = {
    version?: SortOrder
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

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type KeyVersionCreateNestedManyWithoutEncryptionKeyInput = {
    create?: XOR<KeyVersionCreateWithoutEncryptionKeyInput, KeyVersionUncheckedCreateWithoutEncryptionKeyInput> | KeyVersionCreateWithoutEncryptionKeyInput[] | KeyVersionUncheckedCreateWithoutEncryptionKeyInput[]
    connectOrCreate?: KeyVersionCreateOrConnectWithoutEncryptionKeyInput | KeyVersionCreateOrConnectWithoutEncryptionKeyInput[]
    createMany?: KeyVersionCreateManyEncryptionKeyInputEnvelope
    connect?: KeyVersionWhereUniqueInput | KeyVersionWhereUniqueInput[]
  }

  export type KeyVersionUncheckedCreateNestedManyWithoutEncryptionKeyInput = {
    create?: XOR<KeyVersionCreateWithoutEncryptionKeyInput, KeyVersionUncheckedCreateWithoutEncryptionKeyInput> | KeyVersionCreateWithoutEncryptionKeyInput[] | KeyVersionUncheckedCreateWithoutEncryptionKeyInput[]
    connectOrCreate?: KeyVersionCreateOrConnectWithoutEncryptionKeyInput | KeyVersionCreateOrConnectWithoutEncryptionKeyInput[]
    createMany?: KeyVersionCreateManyEncryptionKeyInputEnvelope
    connect?: KeyVersionWhereUniqueInput | KeyVersionWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type KeyVersionUpdateManyWithoutEncryptionKeyNestedInput = {
    create?: XOR<KeyVersionCreateWithoutEncryptionKeyInput, KeyVersionUncheckedCreateWithoutEncryptionKeyInput> | KeyVersionCreateWithoutEncryptionKeyInput[] | KeyVersionUncheckedCreateWithoutEncryptionKeyInput[]
    connectOrCreate?: KeyVersionCreateOrConnectWithoutEncryptionKeyInput | KeyVersionCreateOrConnectWithoutEncryptionKeyInput[]
    upsert?: KeyVersionUpsertWithWhereUniqueWithoutEncryptionKeyInput | KeyVersionUpsertWithWhereUniqueWithoutEncryptionKeyInput[]
    createMany?: KeyVersionCreateManyEncryptionKeyInputEnvelope
    set?: KeyVersionWhereUniqueInput | KeyVersionWhereUniqueInput[]
    disconnect?: KeyVersionWhereUniqueInput | KeyVersionWhereUniqueInput[]
    delete?: KeyVersionWhereUniqueInput | KeyVersionWhereUniqueInput[]
    connect?: KeyVersionWhereUniqueInput | KeyVersionWhereUniqueInput[]
    update?: KeyVersionUpdateWithWhereUniqueWithoutEncryptionKeyInput | KeyVersionUpdateWithWhereUniqueWithoutEncryptionKeyInput[]
    updateMany?: KeyVersionUpdateManyWithWhereWithoutEncryptionKeyInput | KeyVersionUpdateManyWithWhereWithoutEncryptionKeyInput[]
    deleteMany?: KeyVersionScalarWhereInput | KeyVersionScalarWhereInput[]
  }

  export type KeyVersionUncheckedUpdateManyWithoutEncryptionKeyNestedInput = {
    create?: XOR<KeyVersionCreateWithoutEncryptionKeyInput, KeyVersionUncheckedCreateWithoutEncryptionKeyInput> | KeyVersionCreateWithoutEncryptionKeyInput[] | KeyVersionUncheckedCreateWithoutEncryptionKeyInput[]
    connectOrCreate?: KeyVersionCreateOrConnectWithoutEncryptionKeyInput | KeyVersionCreateOrConnectWithoutEncryptionKeyInput[]
    upsert?: KeyVersionUpsertWithWhereUniqueWithoutEncryptionKeyInput | KeyVersionUpsertWithWhereUniqueWithoutEncryptionKeyInput[]
    createMany?: KeyVersionCreateManyEncryptionKeyInputEnvelope
    set?: KeyVersionWhereUniqueInput | KeyVersionWhereUniqueInput[]
    disconnect?: KeyVersionWhereUniqueInput | KeyVersionWhereUniqueInput[]
    delete?: KeyVersionWhereUniqueInput | KeyVersionWhereUniqueInput[]
    connect?: KeyVersionWhereUniqueInput | KeyVersionWhereUniqueInput[]
    update?: KeyVersionUpdateWithWhereUniqueWithoutEncryptionKeyInput | KeyVersionUpdateWithWhereUniqueWithoutEncryptionKeyInput[]
    updateMany?: KeyVersionUpdateManyWithWhereWithoutEncryptionKeyInput | KeyVersionUpdateManyWithWhereWithoutEncryptionKeyInput[]
    deleteMany?: KeyVersionScalarWhereInput | KeyVersionScalarWhereInput[]
  }

  export type EncryptionKeyCreateNestedOneWithoutKeyVersionsInput = {
    create?: XOR<EncryptionKeyCreateWithoutKeyVersionsInput, EncryptionKeyUncheckedCreateWithoutKeyVersionsInput>
    connectOrCreate?: EncryptionKeyCreateOrConnectWithoutKeyVersionsInput
    connect?: EncryptionKeyWhereUniqueInput
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type EncryptionKeyUpdateOneRequiredWithoutKeyVersionsNestedInput = {
    create?: XOR<EncryptionKeyCreateWithoutKeyVersionsInput, EncryptionKeyUncheckedCreateWithoutKeyVersionsInput>
    connectOrCreate?: EncryptionKeyCreateOrConnectWithoutKeyVersionsInput
    upsert?: EncryptionKeyUpsertWithoutKeyVersionsInput
    connect?: EncryptionKeyWhereUniqueInput
    update?: XOR<XOR<EncryptionKeyUpdateToOneWithWhereWithoutKeyVersionsInput, EncryptionKeyUpdateWithoutKeyVersionsInput>, EncryptionKeyUncheckedUpdateWithoutKeyVersionsInput>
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

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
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

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type KeyVersionCreateWithoutEncryptionKeyInput = {
    id?: string
    version: number
    key: string
    active?: boolean
    createdAt?: Date | string
  }

  export type KeyVersionUncheckedCreateWithoutEncryptionKeyInput = {
    id?: string
    version: number
    key: string
    active?: boolean
    createdAt?: Date | string
  }

  export type KeyVersionCreateOrConnectWithoutEncryptionKeyInput = {
    where: KeyVersionWhereUniqueInput
    create: XOR<KeyVersionCreateWithoutEncryptionKeyInput, KeyVersionUncheckedCreateWithoutEncryptionKeyInput>
  }

  export type KeyVersionCreateManyEncryptionKeyInputEnvelope = {
    data: KeyVersionCreateManyEncryptionKeyInput | KeyVersionCreateManyEncryptionKeyInput[]
    skipDuplicates?: boolean
  }

  export type KeyVersionUpsertWithWhereUniqueWithoutEncryptionKeyInput = {
    where: KeyVersionWhereUniqueInput
    update: XOR<KeyVersionUpdateWithoutEncryptionKeyInput, KeyVersionUncheckedUpdateWithoutEncryptionKeyInput>
    create: XOR<KeyVersionCreateWithoutEncryptionKeyInput, KeyVersionUncheckedCreateWithoutEncryptionKeyInput>
  }

  export type KeyVersionUpdateWithWhereUniqueWithoutEncryptionKeyInput = {
    where: KeyVersionWhereUniqueInput
    data: XOR<KeyVersionUpdateWithoutEncryptionKeyInput, KeyVersionUncheckedUpdateWithoutEncryptionKeyInput>
  }

  export type KeyVersionUpdateManyWithWhereWithoutEncryptionKeyInput = {
    where: KeyVersionScalarWhereInput
    data: XOR<KeyVersionUpdateManyMutationInput, KeyVersionUncheckedUpdateManyWithoutEncryptionKeyInput>
  }

  export type KeyVersionScalarWhereInput = {
    AND?: KeyVersionScalarWhereInput | KeyVersionScalarWhereInput[]
    OR?: KeyVersionScalarWhereInput[]
    NOT?: KeyVersionScalarWhereInput | KeyVersionScalarWhereInput[]
    id?: StringFilter<"KeyVersion"> | string
    keyId?: StringFilter<"KeyVersion"> | string
    version?: IntFilter<"KeyVersion"> | number
    key?: StringFilter<"KeyVersion"> | string
    active?: BoolFilter<"KeyVersion"> | boolean
    createdAt?: DateTimeFilter<"KeyVersion"> | Date | string
  }

  export type EncryptionKeyCreateWithoutKeyVersionsInput = {
    id?: string
    currentKey: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type EncryptionKeyUncheckedCreateWithoutKeyVersionsInput = {
    id?: string
    currentKey: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type EncryptionKeyCreateOrConnectWithoutKeyVersionsInput = {
    where: EncryptionKeyWhereUniqueInput
    create: XOR<EncryptionKeyCreateWithoutKeyVersionsInput, EncryptionKeyUncheckedCreateWithoutKeyVersionsInput>
  }

  export type EncryptionKeyUpsertWithoutKeyVersionsInput = {
    update: XOR<EncryptionKeyUpdateWithoutKeyVersionsInput, EncryptionKeyUncheckedUpdateWithoutKeyVersionsInput>
    create: XOR<EncryptionKeyCreateWithoutKeyVersionsInput, EncryptionKeyUncheckedCreateWithoutKeyVersionsInput>
    where?: EncryptionKeyWhereInput
  }

  export type EncryptionKeyUpdateToOneWithWhereWithoutKeyVersionsInput = {
    where?: EncryptionKeyWhereInput
    data: XOR<EncryptionKeyUpdateWithoutKeyVersionsInput, EncryptionKeyUncheckedUpdateWithoutKeyVersionsInput>
  }

  export type EncryptionKeyUpdateWithoutKeyVersionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    currentKey?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EncryptionKeyUncheckedUpdateWithoutKeyVersionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    currentKey?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KeyVersionCreateManyEncryptionKeyInput = {
    id?: string
    version: number
    key: string
    active?: boolean
    createdAt?: Date | string
  }

  export type KeyVersionUpdateWithoutEncryptionKeyInput = {
    id?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    key?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KeyVersionUncheckedUpdateWithoutEncryptionKeyInput = {
    id?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    key?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KeyVersionUncheckedUpdateManyWithoutEncryptionKeyInput = {
    id?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    key?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Aliases for legacy arg types
   */
    /**
     * @deprecated Use EncryptionKeyCountOutputTypeDefaultArgs instead
     */
    export type EncryptionKeyCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = EncryptionKeyCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use EncryptionKeyDefaultArgs instead
     */
    export type EncryptionKeyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = EncryptionKeyDefaultArgs<ExtArgs>
    /**
     * @deprecated Use KeyVersionDefaultArgs instead
     */
    export type KeyVersionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = KeyVersionDefaultArgs<ExtArgs>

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