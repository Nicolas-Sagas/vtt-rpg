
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
 * Model Personagem
 * 
 */
export type Personagem = $Result.DefaultSelection<Prisma.$PersonagemPayload>
/**
 * Model Efeito
 * 
 */
export type Efeito = $Result.DefaultSelection<Prisma.$EfeitoPayload>
/**
 * Model Talento
 * 
 */
export type Talento = $Result.DefaultSelection<Prisma.$TalentoPayload>
/**
 * Model Item
 * 
 */
export type Item = $Result.DefaultSelection<Prisma.$ItemPayload>
/**
 * Model Monstro
 * 
 */
export type Monstro = $Result.DefaultSelection<Prisma.$MonstroPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Personagems
 * const personagems = await prisma.personagem.findMany()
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
   * // Fetch zero or more Personagems
   * const personagems = await prisma.personagem.findMany()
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
   * `prisma.personagem`: Exposes CRUD operations for the **Personagem** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Personagems
    * const personagems = await prisma.personagem.findMany()
    * ```
    */
  get personagem(): Prisma.PersonagemDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.efeito`: Exposes CRUD operations for the **Efeito** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Efeitos
    * const efeitos = await prisma.efeito.findMany()
    * ```
    */
  get efeito(): Prisma.EfeitoDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.talento`: Exposes CRUD operations for the **Talento** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Talentos
    * const talentos = await prisma.talento.findMany()
    * ```
    */
  get talento(): Prisma.TalentoDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.item`: Exposes CRUD operations for the **Item** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Items
    * const items = await prisma.item.findMany()
    * ```
    */
  get item(): Prisma.ItemDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.monstro`: Exposes CRUD operations for the **Monstro** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Monstros
    * const monstros = await prisma.monstro.findMany()
    * ```
    */
  get monstro(): Prisma.MonstroDelegate<ExtArgs, ClientOptions>;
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
   * Prisma Client JS version: 6.19.1
   * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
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
    Personagem: 'Personagem',
    Efeito: 'Efeito',
    Talento: 'Talento',
    Item: 'Item',
    Monstro: 'Monstro'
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
      modelProps: "personagem" | "efeito" | "talento" | "item" | "monstro"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Personagem: {
        payload: Prisma.$PersonagemPayload<ExtArgs>
        fields: Prisma.PersonagemFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PersonagemFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PersonagemPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PersonagemFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PersonagemPayload>
          }
          findFirst: {
            args: Prisma.PersonagemFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PersonagemPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PersonagemFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PersonagemPayload>
          }
          findMany: {
            args: Prisma.PersonagemFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PersonagemPayload>[]
          }
          create: {
            args: Prisma.PersonagemCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PersonagemPayload>
          }
          createMany: {
            args: Prisma.PersonagemCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PersonagemCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PersonagemPayload>[]
          }
          delete: {
            args: Prisma.PersonagemDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PersonagemPayload>
          }
          update: {
            args: Prisma.PersonagemUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PersonagemPayload>
          }
          deleteMany: {
            args: Prisma.PersonagemDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PersonagemUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PersonagemUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PersonagemPayload>[]
          }
          upsert: {
            args: Prisma.PersonagemUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PersonagemPayload>
          }
          aggregate: {
            args: Prisma.PersonagemAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePersonagem>
          }
          groupBy: {
            args: Prisma.PersonagemGroupByArgs<ExtArgs>
            result: $Utils.Optional<PersonagemGroupByOutputType>[]
          }
          count: {
            args: Prisma.PersonagemCountArgs<ExtArgs>
            result: $Utils.Optional<PersonagemCountAggregateOutputType> | number
          }
        }
      }
      Efeito: {
        payload: Prisma.$EfeitoPayload<ExtArgs>
        fields: Prisma.EfeitoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.EfeitoFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EfeitoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.EfeitoFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EfeitoPayload>
          }
          findFirst: {
            args: Prisma.EfeitoFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EfeitoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.EfeitoFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EfeitoPayload>
          }
          findMany: {
            args: Prisma.EfeitoFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EfeitoPayload>[]
          }
          create: {
            args: Prisma.EfeitoCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EfeitoPayload>
          }
          createMany: {
            args: Prisma.EfeitoCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.EfeitoCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EfeitoPayload>[]
          }
          delete: {
            args: Prisma.EfeitoDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EfeitoPayload>
          }
          update: {
            args: Prisma.EfeitoUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EfeitoPayload>
          }
          deleteMany: {
            args: Prisma.EfeitoDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.EfeitoUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.EfeitoUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EfeitoPayload>[]
          }
          upsert: {
            args: Prisma.EfeitoUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EfeitoPayload>
          }
          aggregate: {
            args: Prisma.EfeitoAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateEfeito>
          }
          groupBy: {
            args: Prisma.EfeitoGroupByArgs<ExtArgs>
            result: $Utils.Optional<EfeitoGroupByOutputType>[]
          }
          count: {
            args: Prisma.EfeitoCountArgs<ExtArgs>
            result: $Utils.Optional<EfeitoCountAggregateOutputType> | number
          }
        }
      }
      Talento: {
        payload: Prisma.$TalentoPayload<ExtArgs>
        fields: Prisma.TalentoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TalentoFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TalentoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TalentoFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TalentoPayload>
          }
          findFirst: {
            args: Prisma.TalentoFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TalentoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TalentoFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TalentoPayload>
          }
          findMany: {
            args: Prisma.TalentoFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TalentoPayload>[]
          }
          create: {
            args: Prisma.TalentoCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TalentoPayload>
          }
          createMany: {
            args: Prisma.TalentoCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TalentoCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TalentoPayload>[]
          }
          delete: {
            args: Prisma.TalentoDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TalentoPayload>
          }
          update: {
            args: Prisma.TalentoUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TalentoPayload>
          }
          deleteMany: {
            args: Prisma.TalentoDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TalentoUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TalentoUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TalentoPayload>[]
          }
          upsert: {
            args: Prisma.TalentoUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TalentoPayload>
          }
          aggregate: {
            args: Prisma.TalentoAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTalento>
          }
          groupBy: {
            args: Prisma.TalentoGroupByArgs<ExtArgs>
            result: $Utils.Optional<TalentoGroupByOutputType>[]
          }
          count: {
            args: Prisma.TalentoCountArgs<ExtArgs>
            result: $Utils.Optional<TalentoCountAggregateOutputType> | number
          }
        }
      }
      Item: {
        payload: Prisma.$ItemPayload<ExtArgs>
        fields: Prisma.ItemFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ItemFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ItemFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemPayload>
          }
          findFirst: {
            args: Prisma.ItemFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ItemFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemPayload>
          }
          findMany: {
            args: Prisma.ItemFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemPayload>[]
          }
          create: {
            args: Prisma.ItemCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemPayload>
          }
          createMany: {
            args: Prisma.ItemCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ItemCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemPayload>[]
          }
          delete: {
            args: Prisma.ItemDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemPayload>
          }
          update: {
            args: Prisma.ItemUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemPayload>
          }
          deleteMany: {
            args: Prisma.ItemDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ItemUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ItemUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemPayload>[]
          }
          upsert: {
            args: Prisma.ItemUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemPayload>
          }
          aggregate: {
            args: Prisma.ItemAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateItem>
          }
          groupBy: {
            args: Prisma.ItemGroupByArgs<ExtArgs>
            result: $Utils.Optional<ItemGroupByOutputType>[]
          }
          count: {
            args: Prisma.ItemCountArgs<ExtArgs>
            result: $Utils.Optional<ItemCountAggregateOutputType> | number
          }
        }
      }
      Monstro: {
        payload: Prisma.$MonstroPayload<ExtArgs>
        fields: Prisma.MonstroFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MonstroFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MonstroPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MonstroFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MonstroPayload>
          }
          findFirst: {
            args: Prisma.MonstroFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MonstroPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MonstroFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MonstroPayload>
          }
          findMany: {
            args: Prisma.MonstroFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MonstroPayload>[]
          }
          create: {
            args: Prisma.MonstroCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MonstroPayload>
          }
          createMany: {
            args: Prisma.MonstroCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MonstroCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MonstroPayload>[]
          }
          delete: {
            args: Prisma.MonstroDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MonstroPayload>
          }
          update: {
            args: Prisma.MonstroUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MonstroPayload>
          }
          deleteMany: {
            args: Prisma.MonstroDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MonstroUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MonstroUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MonstroPayload>[]
          }
          upsert: {
            args: Prisma.MonstroUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MonstroPayload>
          }
          aggregate: {
            args: Prisma.MonstroAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMonstro>
          }
          groupBy: {
            args: Prisma.MonstroGroupByArgs<ExtArgs>
            result: $Utils.Optional<MonstroGroupByOutputType>[]
          }
          count: {
            args: Prisma.MonstroCountArgs<ExtArgs>
            result: $Utils.Optional<MonstroCountAggregateOutputType> | number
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
    personagem?: PersonagemOmit
    efeito?: EfeitoOmit
    talento?: TalentoOmit
    item?: ItemOmit
    monstro?: MonstroOmit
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
   * Models
   */

  /**
   * Model Personagem
   */

  export type AggregatePersonagem = {
    _count: PersonagemCountAggregateOutputType | null
    _avg: PersonagemAvgAggregateOutputType | null
    _sum: PersonagemSumAggregateOutputType | null
    _min: PersonagemMinAggregateOutputType | null
    _max: PersonagemMaxAggregateOutputType | null
  }

  export type PersonagemAvgAggregateOutputType = {
    forca: number | null
    agilidade: number | null
    intelecto: number | null
    pvAtual: number | null
    pvMax: number | null
    manaAtual: number | null
    manaMax: number | null
    peAtual: number | null
    peMax: number | null
    defesa: number | null
    protecao: number | null
    esquiva: number | null
  }

  export type PersonagemSumAggregateOutputType = {
    forca: number | null
    agilidade: number | null
    intelecto: number | null
    pvAtual: number | null
    pvMax: number | null
    manaAtual: number | null
    manaMax: number | null
    peAtual: number | null
    peMax: number | null
    defesa: number | null
    protecao: number | null
    esquiva: number | null
  }

  export type PersonagemMinAggregateOutputType = {
    id: string | null
    createdAt: Date | null
    updatedAt: Date | null
    nome: string | null
    origem: string | null
    classe: string | null
    forca: number | null
    agilidade: number | null
    intelecto: number | null
    pvAtual: number | null
    pvMax: number | null
    manaAtual: number | null
    manaMax: number | null
    peAtual: number | null
    peMax: number | null
    defesa: number | null
    protecao: number | null
    esquiva: number | null
    dadosExtras: string | null
  }

  export type PersonagemMaxAggregateOutputType = {
    id: string | null
    createdAt: Date | null
    updatedAt: Date | null
    nome: string | null
    origem: string | null
    classe: string | null
    forca: number | null
    agilidade: number | null
    intelecto: number | null
    pvAtual: number | null
    pvMax: number | null
    manaAtual: number | null
    manaMax: number | null
    peAtual: number | null
    peMax: number | null
    defesa: number | null
    protecao: number | null
    esquiva: number | null
    dadosExtras: string | null
  }

  export type PersonagemCountAggregateOutputType = {
    id: number
    createdAt: number
    updatedAt: number
    nome: number
    origem: number
    classe: number
    forca: number
    agilidade: number
    intelecto: number
    pvAtual: number
    pvMax: number
    manaAtual: number
    manaMax: number
    peAtual: number
    peMax: number
    defesa: number
    protecao: number
    esquiva: number
    dadosExtras: number
    _all: number
  }


  export type PersonagemAvgAggregateInputType = {
    forca?: true
    agilidade?: true
    intelecto?: true
    pvAtual?: true
    pvMax?: true
    manaAtual?: true
    manaMax?: true
    peAtual?: true
    peMax?: true
    defesa?: true
    protecao?: true
    esquiva?: true
  }

  export type PersonagemSumAggregateInputType = {
    forca?: true
    agilidade?: true
    intelecto?: true
    pvAtual?: true
    pvMax?: true
    manaAtual?: true
    manaMax?: true
    peAtual?: true
    peMax?: true
    defesa?: true
    protecao?: true
    esquiva?: true
  }

  export type PersonagemMinAggregateInputType = {
    id?: true
    createdAt?: true
    updatedAt?: true
    nome?: true
    origem?: true
    classe?: true
    forca?: true
    agilidade?: true
    intelecto?: true
    pvAtual?: true
    pvMax?: true
    manaAtual?: true
    manaMax?: true
    peAtual?: true
    peMax?: true
    defesa?: true
    protecao?: true
    esquiva?: true
    dadosExtras?: true
  }

  export type PersonagemMaxAggregateInputType = {
    id?: true
    createdAt?: true
    updatedAt?: true
    nome?: true
    origem?: true
    classe?: true
    forca?: true
    agilidade?: true
    intelecto?: true
    pvAtual?: true
    pvMax?: true
    manaAtual?: true
    manaMax?: true
    peAtual?: true
    peMax?: true
    defesa?: true
    protecao?: true
    esquiva?: true
    dadosExtras?: true
  }

  export type PersonagemCountAggregateInputType = {
    id?: true
    createdAt?: true
    updatedAt?: true
    nome?: true
    origem?: true
    classe?: true
    forca?: true
    agilidade?: true
    intelecto?: true
    pvAtual?: true
    pvMax?: true
    manaAtual?: true
    manaMax?: true
    peAtual?: true
    peMax?: true
    defesa?: true
    protecao?: true
    esquiva?: true
    dadosExtras?: true
    _all?: true
  }

  export type PersonagemAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Personagem to aggregate.
     */
    where?: PersonagemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Personagems to fetch.
     */
    orderBy?: PersonagemOrderByWithRelationInput | PersonagemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PersonagemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Personagems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Personagems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Personagems
    **/
    _count?: true | PersonagemCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PersonagemAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PersonagemSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PersonagemMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PersonagemMaxAggregateInputType
  }

  export type GetPersonagemAggregateType<T extends PersonagemAggregateArgs> = {
        [P in keyof T & keyof AggregatePersonagem]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePersonagem[P]>
      : GetScalarType<T[P], AggregatePersonagem[P]>
  }




  export type PersonagemGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PersonagemWhereInput
    orderBy?: PersonagemOrderByWithAggregationInput | PersonagemOrderByWithAggregationInput[]
    by: PersonagemScalarFieldEnum[] | PersonagemScalarFieldEnum
    having?: PersonagemScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PersonagemCountAggregateInputType | true
    _avg?: PersonagemAvgAggregateInputType
    _sum?: PersonagemSumAggregateInputType
    _min?: PersonagemMinAggregateInputType
    _max?: PersonagemMaxAggregateInputType
  }

  export type PersonagemGroupByOutputType = {
    id: string
    createdAt: Date
    updatedAt: Date
    nome: string
    origem: string
    classe: string
    forca: number
    agilidade: number
    intelecto: number
    pvAtual: number
    pvMax: number
    manaAtual: number
    manaMax: number
    peAtual: number
    peMax: number
    defesa: number
    protecao: number
    esquiva: number
    dadosExtras: string
    _count: PersonagemCountAggregateOutputType | null
    _avg: PersonagemAvgAggregateOutputType | null
    _sum: PersonagemSumAggregateOutputType | null
    _min: PersonagemMinAggregateOutputType | null
    _max: PersonagemMaxAggregateOutputType | null
  }

  type GetPersonagemGroupByPayload<T extends PersonagemGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PersonagemGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PersonagemGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PersonagemGroupByOutputType[P]>
            : GetScalarType<T[P], PersonagemGroupByOutputType[P]>
        }
      >
    >


  export type PersonagemSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    nome?: boolean
    origem?: boolean
    classe?: boolean
    forca?: boolean
    agilidade?: boolean
    intelecto?: boolean
    pvAtual?: boolean
    pvMax?: boolean
    manaAtual?: boolean
    manaMax?: boolean
    peAtual?: boolean
    peMax?: boolean
    defesa?: boolean
    protecao?: boolean
    esquiva?: boolean
    dadosExtras?: boolean
  }, ExtArgs["result"]["personagem"]>

  export type PersonagemSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    nome?: boolean
    origem?: boolean
    classe?: boolean
    forca?: boolean
    agilidade?: boolean
    intelecto?: boolean
    pvAtual?: boolean
    pvMax?: boolean
    manaAtual?: boolean
    manaMax?: boolean
    peAtual?: boolean
    peMax?: boolean
    defesa?: boolean
    protecao?: boolean
    esquiva?: boolean
    dadosExtras?: boolean
  }, ExtArgs["result"]["personagem"]>

  export type PersonagemSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    nome?: boolean
    origem?: boolean
    classe?: boolean
    forca?: boolean
    agilidade?: boolean
    intelecto?: boolean
    pvAtual?: boolean
    pvMax?: boolean
    manaAtual?: boolean
    manaMax?: boolean
    peAtual?: boolean
    peMax?: boolean
    defesa?: boolean
    protecao?: boolean
    esquiva?: boolean
    dadosExtras?: boolean
  }, ExtArgs["result"]["personagem"]>

  export type PersonagemSelectScalar = {
    id?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    nome?: boolean
    origem?: boolean
    classe?: boolean
    forca?: boolean
    agilidade?: boolean
    intelecto?: boolean
    pvAtual?: boolean
    pvMax?: boolean
    manaAtual?: boolean
    manaMax?: boolean
    peAtual?: boolean
    peMax?: boolean
    defesa?: boolean
    protecao?: boolean
    esquiva?: boolean
    dadosExtras?: boolean
  }

  export type PersonagemOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "createdAt" | "updatedAt" | "nome" | "origem" | "classe" | "forca" | "agilidade" | "intelecto" | "pvAtual" | "pvMax" | "manaAtual" | "manaMax" | "peAtual" | "peMax" | "defesa" | "protecao" | "esquiva" | "dadosExtras", ExtArgs["result"]["personagem"]>

  export type $PersonagemPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Personagem"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      createdAt: Date
      updatedAt: Date
      nome: string
      origem: string
      classe: string
      forca: number
      agilidade: number
      intelecto: number
      pvAtual: number
      pvMax: number
      manaAtual: number
      manaMax: number
      peAtual: number
      peMax: number
      defesa: number
      protecao: number
      esquiva: number
      dadosExtras: string
    }, ExtArgs["result"]["personagem"]>
    composites: {}
  }

  type PersonagemGetPayload<S extends boolean | null | undefined | PersonagemDefaultArgs> = $Result.GetResult<Prisma.$PersonagemPayload, S>

  type PersonagemCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PersonagemFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PersonagemCountAggregateInputType | true
    }

  export interface PersonagemDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Personagem'], meta: { name: 'Personagem' } }
    /**
     * Find zero or one Personagem that matches the filter.
     * @param {PersonagemFindUniqueArgs} args - Arguments to find a Personagem
     * @example
     * // Get one Personagem
     * const personagem = await prisma.personagem.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PersonagemFindUniqueArgs>(args: SelectSubset<T, PersonagemFindUniqueArgs<ExtArgs>>): Prisma__PersonagemClient<$Result.GetResult<Prisma.$PersonagemPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Personagem that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PersonagemFindUniqueOrThrowArgs} args - Arguments to find a Personagem
     * @example
     * // Get one Personagem
     * const personagem = await prisma.personagem.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PersonagemFindUniqueOrThrowArgs>(args: SelectSubset<T, PersonagemFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PersonagemClient<$Result.GetResult<Prisma.$PersonagemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Personagem that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PersonagemFindFirstArgs} args - Arguments to find a Personagem
     * @example
     * // Get one Personagem
     * const personagem = await prisma.personagem.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PersonagemFindFirstArgs>(args?: SelectSubset<T, PersonagemFindFirstArgs<ExtArgs>>): Prisma__PersonagemClient<$Result.GetResult<Prisma.$PersonagemPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Personagem that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PersonagemFindFirstOrThrowArgs} args - Arguments to find a Personagem
     * @example
     * // Get one Personagem
     * const personagem = await prisma.personagem.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PersonagemFindFirstOrThrowArgs>(args?: SelectSubset<T, PersonagemFindFirstOrThrowArgs<ExtArgs>>): Prisma__PersonagemClient<$Result.GetResult<Prisma.$PersonagemPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Personagems that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PersonagemFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Personagems
     * const personagems = await prisma.personagem.findMany()
     * 
     * // Get first 10 Personagems
     * const personagems = await prisma.personagem.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const personagemWithIdOnly = await prisma.personagem.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PersonagemFindManyArgs>(args?: SelectSubset<T, PersonagemFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PersonagemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Personagem.
     * @param {PersonagemCreateArgs} args - Arguments to create a Personagem.
     * @example
     * // Create one Personagem
     * const Personagem = await prisma.personagem.create({
     *   data: {
     *     // ... data to create a Personagem
     *   }
     * })
     * 
     */
    create<T extends PersonagemCreateArgs>(args: SelectSubset<T, PersonagemCreateArgs<ExtArgs>>): Prisma__PersonagemClient<$Result.GetResult<Prisma.$PersonagemPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Personagems.
     * @param {PersonagemCreateManyArgs} args - Arguments to create many Personagems.
     * @example
     * // Create many Personagems
     * const personagem = await prisma.personagem.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PersonagemCreateManyArgs>(args?: SelectSubset<T, PersonagemCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Personagems and returns the data saved in the database.
     * @param {PersonagemCreateManyAndReturnArgs} args - Arguments to create many Personagems.
     * @example
     * // Create many Personagems
     * const personagem = await prisma.personagem.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Personagems and only return the `id`
     * const personagemWithIdOnly = await prisma.personagem.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PersonagemCreateManyAndReturnArgs>(args?: SelectSubset<T, PersonagemCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PersonagemPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Personagem.
     * @param {PersonagemDeleteArgs} args - Arguments to delete one Personagem.
     * @example
     * // Delete one Personagem
     * const Personagem = await prisma.personagem.delete({
     *   where: {
     *     // ... filter to delete one Personagem
     *   }
     * })
     * 
     */
    delete<T extends PersonagemDeleteArgs>(args: SelectSubset<T, PersonagemDeleteArgs<ExtArgs>>): Prisma__PersonagemClient<$Result.GetResult<Prisma.$PersonagemPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Personagem.
     * @param {PersonagemUpdateArgs} args - Arguments to update one Personagem.
     * @example
     * // Update one Personagem
     * const personagem = await prisma.personagem.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PersonagemUpdateArgs>(args: SelectSubset<T, PersonagemUpdateArgs<ExtArgs>>): Prisma__PersonagemClient<$Result.GetResult<Prisma.$PersonagemPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Personagems.
     * @param {PersonagemDeleteManyArgs} args - Arguments to filter Personagems to delete.
     * @example
     * // Delete a few Personagems
     * const { count } = await prisma.personagem.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PersonagemDeleteManyArgs>(args?: SelectSubset<T, PersonagemDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Personagems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PersonagemUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Personagems
     * const personagem = await prisma.personagem.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PersonagemUpdateManyArgs>(args: SelectSubset<T, PersonagemUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Personagems and returns the data updated in the database.
     * @param {PersonagemUpdateManyAndReturnArgs} args - Arguments to update many Personagems.
     * @example
     * // Update many Personagems
     * const personagem = await prisma.personagem.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Personagems and only return the `id`
     * const personagemWithIdOnly = await prisma.personagem.updateManyAndReturn({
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
    updateManyAndReturn<T extends PersonagemUpdateManyAndReturnArgs>(args: SelectSubset<T, PersonagemUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PersonagemPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Personagem.
     * @param {PersonagemUpsertArgs} args - Arguments to update or create a Personagem.
     * @example
     * // Update or create a Personagem
     * const personagem = await prisma.personagem.upsert({
     *   create: {
     *     // ... data to create a Personagem
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Personagem we want to update
     *   }
     * })
     */
    upsert<T extends PersonagemUpsertArgs>(args: SelectSubset<T, PersonagemUpsertArgs<ExtArgs>>): Prisma__PersonagemClient<$Result.GetResult<Prisma.$PersonagemPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Personagems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PersonagemCountArgs} args - Arguments to filter Personagems to count.
     * @example
     * // Count the number of Personagems
     * const count = await prisma.personagem.count({
     *   where: {
     *     // ... the filter for the Personagems we want to count
     *   }
     * })
    **/
    count<T extends PersonagemCountArgs>(
      args?: Subset<T, PersonagemCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PersonagemCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Personagem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PersonagemAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends PersonagemAggregateArgs>(args: Subset<T, PersonagemAggregateArgs>): Prisma.PrismaPromise<GetPersonagemAggregateType<T>>

    /**
     * Group by Personagem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PersonagemGroupByArgs} args - Group by arguments.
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
      T extends PersonagemGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PersonagemGroupByArgs['orderBy'] }
        : { orderBy?: PersonagemGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, PersonagemGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPersonagemGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Personagem model
   */
  readonly fields: PersonagemFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Personagem.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PersonagemClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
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
   * Fields of the Personagem model
   */
  interface PersonagemFieldRefs {
    readonly id: FieldRef<"Personagem", 'String'>
    readonly createdAt: FieldRef<"Personagem", 'DateTime'>
    readonly updatedAt: FieldRef<"Personagem", 'DateTime'>
    readonly nome: FieldRef<"Personagem", 'String'>
    readonly origem: FieldRef<"Personagem", 'String'>
    readonly classe: FieldRef<"Personagem", 'String'>
    readonly forca: FieldRef<"Personagem", 'Int'>
    readonly agilidade: FieldRef<"Personagem", 'Int'>
    readonly intelecto: FieldRef<"Personagem", 'Int'>
    readonly pvAtual: FieldRef<"Personagem", 'Int'>
    readonly pvMax: FieldRef<"Personagem", 'Int'>
    readonly manaAtual: FieldRef<"Personagem", 'Int'>
    readonly manaMax: FieldRef<"Personagem", 'Int'>
    readonly peAtual: FieldRef<"Personagem", 'Int'>
    readonly peMax: FieldRef<"Personagem", 'Int'>
    readonly defesa: FieldRef<"Personagem", 'Int'>
    readonly protecao: FieldRef<"Personagem", 'Int'>
    readonly esquiva: FieldRef<"Personagem", 'Int'>
    readonly dadosExtras: FieldRef<"Personagem", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Personagem findUnique
   */
  export type PersonagemFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Personagem
     */
    select?: PersonagemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Personagem
     */
    omit?: PersonagemOmit<ExtArgs> | null
    /**
     * Filter, which Personagem to fetch.
     */
    where: PersonagemWhereUniqueInput
  }

  /**
   * Personagem findUniqueOrThrow
   */
  export type PersonagemFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Personagem
     */
    select?: PersonagemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Personagem
     */
    omit?: PersonagemOmit<ExtArgs> | null
    /**
     * Filter, which Personagem to fetch.
     */
    where: PersonagemWhereUniqueInput
  }

  /**
   * Personagem findFirst
   */
  export type PersonagemFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Personagem
     */
    select?: PersonagemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Personagem
     */
    omit?: PersonagemOmit<ExtArgs> | null
    /**
     * Filter, which Personagem to fetch.
     */
    where?: PersonagemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Personagems to fetch.
     */
    orderBy?: PersonagemOrderByWithRelationInput | PersonagemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Personagems.
     */
    cursor?: PersonagemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Personagems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Personagems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Personagems.
     */
    distinct?: PersonagemScalarFieldEnum | PersonagemScalarFieldEnum[]
  }

  /**
   * Personagem findFirstOrThrow
   */
  export type PersonagemFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Personagem
     */
    select?: PersonagemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Personagem
     */
    omit?: PersonagemOmit<ExtArgs> | null
    /**
     * Filter, which Personagem to fetch.
     */
    where?: PersonagemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Personagems to fetch.
     */
    orderBy?: PersonagemOrderByWithRelationInput | PersonagemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Personagems.
     */
    cursor?: PersonagemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Personagems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Personagems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Personagems.
     */
    distinct?: PersonagemScalarFieldEnum | PersonagemScalarFieldEnum[]
  }

  /**
   * Personagem findMany
   */
  export type PersonagemFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Personagem
     */
    select?: PersonagemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Personagem
     */
    omit?: PersonagemOmit<ExtArgs> | null
    /**
     * Filter, which Personagems to fetch.
     */
    where?: PersonagemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Personagems to fetch.
     */
    orderBy?: PersonagemOrderByWithRelationInput | PersonagemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Personagems.
     */
    cursor?: PersonagemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Personagems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Personagems.
     */
    skip?: number
    distinct?: PersonagemScalarFieldEnum | PersonagemScalarFieldEnum[]
  }

  /**
   * Personagem create
   */
  export type PersonagemCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Personagem
     */
    select?: PersonagemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Personagem
     */
    omit?: PersonagemOmit<ExtArgs> | null
    /**
     * The data needed to create a Personagem.
     */
    data: XOR<PersonagemCreateInput, PersonagemUncheckedCreateInput>
  }

  /**
   * Personagem createMany
   */
  export type PersonagemCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Personagems.
     */
    data: PersonagemCreateManyInput | PersonagemCreateManyInput[]
  }

  /**
   * Personagem createManyAndReturn
   */
  export type PersonagemCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Personagem
     */
    select?: PersonagemSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Personagem
     */
    omit?: PersonagemOmit<ExtArgs> | null
    /**
     * The data used to create many Personagems.
     */
    data: PersonagemCreateManyInput | PersonagemCreateManyInput[]
  }

  /**
   * Personagem update
   */
  export type PersonagemUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Personagem
     */
    select?: PersonagemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Personagem
     */
    omit?: PersonagemOmit<ExtArgs> | null
    /**
     * The data needed to update a Personagem.
     */
    data: XOR<PersonagemUpdateInput, PersonagemUncheckedUpdateInput>
    /**
     * Choose, which Personagem to update.
     */
    where: PersonagemWhereUniqueInput
  }

  /**
   * Personagem updateMany
   */
  export type PersonagemUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Personagems.
     */
    data: XOR<PersonagemUpdateManyMutationInput, PersonagemUncheckedUpdateManyInput>
    /**
     * Filter which Personagems to update
     */
    where?: PersonagemWhereInput
    /**
     * Limit how many Personagems to update.
     */
    limit?: number
  }

  /**
   * Personagem updateManyAndReturn
   */
  export type PersonagemUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Personagem
     */
    select?: PersonagemSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Personagem
     */
    omit?: PersonagemOmit<ExtArgs> | null
    /**
     * The data used to update Personagems.
     */
    data: XOR<PersonagemUpdateManyMutationInput, PersonagemUncheckedUpdateManyInput>
    /**
     * Filter which Personagems to update
     */
    where?: PersonagemWhereInput
    /**
     * Limit how many Personagems to update.
     */
    limit?: number
  }

  /**
   * Personagem upsert
   */
  export type PersonagemUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Personagem
     */
    select?: PersonagemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Personagem
     */
    omit?: PersonagemOmit<ExtArgs> | null
    /**
     * The filter to search for the Personagem to update in case it exists.
     */
    where: PersonagemWhereUniqueInput
    /**
     * In case the Personagem found by the `where` argument doesn't exist, create a new Personagem with this data.
     */
    create: XOR<PersonagemCreateInput, PersonagemUncheckedCreateInput>
    /**
     * In case the Personagem was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PersonagemUpdateInput, PersonagemUncheckedUpdateInput>
  }

  /**
   * Personagem delete
   */
  export type PersonagemDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Personagem
     */
    select?: PersonagemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Personagem
     */
    omit?: PersonagemOmit<ExtArgs> | null
    /**
     * Filter which Personagem to delete.
     */
    where: PersonagemWhereUniqueInput
  }

  /**
   * Personagem deleteMany
   */
  export type PersonagemDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Personagems to delete
     */
    where?: PersonagemWhereInput
    /**
     * Limit how many Personagems to delete.
     */
    limit?: number
  }

  /**
   * Personagem without action
   */
  export type PersonagemDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Personagem
     */
    select?: PersonagemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Personagem
     */
    omit?: PersonagemOmit<ExtArgs> | null
  }


  /**
   * Model Efeito
   */

  export type AggregateEfeito = {
    _count: EfeitoCountAggregateOutputType | null
    _avg: EfeitoAvgAggregateOutputType | null
    _sum: EfeitoSumAggregateOutputType | null
    _min: EfeitoMinAggregateOutputType | null
    _max: EfeitoMaxAggregateOutputType | null
  }

  export type EfeitoAvgAggregateOutputType = {
    multiplicador: number | null
    maxPM: number | null
    custoFixo: number | null
  }

  export type EfeitoSumAggregateOutputType = {
    multiplicador: number | null
    maxPM: number | null
    custoFixo: number | null
  }

  export type EfeitoMinAggregateOutputType = {
    id: string | null
    nome: string | null
    key: string | null
    descricao: string | null
    regra: string | null
    multiplicador: number | null
    unidade: string | null
    maxPM: number | null
    custoFixo: number | null
    createdAt: Date | null
  }

  export type EfeitoMaxAggregateOutputType = {
    id: string | null
    nome: string | null
    key: string | null
    descricao: string | null
    regra: string | null
    multiplicador: number | null
    unidade: string | null
    maxPM: number | null
    custoFixo: number | null
    createdAt: Date | null
  }

  export type EfeitoCountAggregateOutputType = {
    id: number
    nome: number
    key: number
    descricao: number
    regra: number
    multiplicador: number
    unidade: number
    maxPM: number
    custoFixo: number
    createdAt: number
    _all: number
  }


  export type EfeitoAvgAggregateInputType = {
    multiplicador?: true
    maxPM?: true
    custoFixo?: true
  }

  export type EfeitoSumAggregateInputType = {
    multiplicador?: true
    maxPM?: true
    custoFixo?: true
  }

  export type EfeitoMinAggregateInputType = {
    id?: true
    nome?: true
    key?: true
    descricao?: true
    regra?: true
    multiplicador?: true
    unidade?: true
    maxPM?: true
    custoFixo?: true
    createdAt?: true
  }

  export type EfeitoMaxAggregateInputType = {
    id?: true
    nome?: true
    key?: true
    descricao?: true
    regra?: true
    multiplicador?: true
    unidade?: true
    maxPM?: true
    custoFixo?: true
    createdAt?: true
  }

  export type EfeitoCountAggregateInputType = {
    id?: true
    nome?: true
    key?: true
    descricao?: true
    regra?: true
    multiplicador?: true
    unidade?: true
    maxPM?: true
    custoFixo?: true
    createdAt?: true
    _all?: true
  }

  export type EfeitoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Efeito to aggregate.
     */
    where?: EfeitoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Efeitos to fetch.
     */
    orderBy?: EfeitoOrderByWithRelationInput | EfeitoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: EfeitoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Efeitos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Efeitos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Efeitos
    **/
    _count?: true | EfeitoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: EfeitoAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: EfeitoSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: EfeitoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: EfeitoMaxAggregateInputType
  }

  export type GetEfeitoAggregateType<T extends EfeitoAggregateArgs> = {
        [P in keyof T & keyof AggregateEfeito]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateEfeito[P]>
      : GetScalarType<T[P], AggregateEfeito[P]>
  }




  export type EfeitoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EfeitoWhereInput
    orderBy?: EfeitoOrderByWithAggregationInput | EfeitoOrderByWithAggregationInput[]
    by: EfeitoScalarFieldEnum[] | EfeitoScalarFieldEnum
    having?: EfeitoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: EfeitoCountAggregateInputType | true
    _avg?: EfeitoAvgAggregateInputType
    _sum?: EfeitoSumAggregateInputType
    _min?: EfeitoMinAggregateInputType
    _max?: EfeitoMaxAggregateInputType
  }

  export type EfeitoGroupByOutputType = {
    id: string
    nome: string
    key: string
    descricao: string
    regra: string
    multiplicador: number
    unidade: string
    maxPM: number
    custoFixo: number
    createdAt: Date
    _count: EfeitoCountAggregateOutputType | null
    _avg: EfeitoAvgAggregateOutputType | null
    _sum: EfeitoSumAggregateOutputType | null
    _min: EfeitoMinAggregateOutputType | null
    _max: EfeitoMaxAggregateOutputType | null
  }

  type GetEfeitoGroupByPayload<T extends EfeitoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<EfeitoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof EfeitoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], EfeitoGroupByOutputType[P]>
            : GetScalarType<T[P], EfeitoGroupByOutputType[P]>
        }
      >
    >


  export type EfeitoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nome?: boolean
    key?: boolean
    descricao?: boolean
    regra?: boolean
    multiplicador?: boolean
    unidade?: boolean
    maxPM?: boolean
    custoFixo?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["efeito"]>

  export type EfeitoSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nome?: boolean
    key?: boolean
    descricao?: boolean
    regra?: boolean
    multiplicador?: boolean
    unidade?: boolean
    maxPM?: boolean
    custoFixo?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["efeito"]>

  export type EfeitoSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nome?: boolean
    key?: boolean
    descricao?: boolean
    regra?: boolean
    multiplicador?: boolean
    unidade?: boolean
    maxPM?: boolean
    custoFixo?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["efeito"]>

  export type EfeitoSelectScalar = {
    id?: boolean
    nome?: boolean
    key?: boolean
    descricao?: boolean
    regra?: boolean
    multiplicador?: boolean
    unidade?: boolean
    maxPM?: boolean
    custoFixo?: boolean
    createdAt?: boolean
  }

  export type EfeitoOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nome" | "key" | "descricao" | "regra" | "multiplicador" | "unidade" | "maxPM" | "custoFixo" | "createdAt", ExtArgs["result"]["efeito"]>

  export type $EfeitoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Efeito"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      nome: string
      key: string
      descricao: string
      regra: string
      multiplicador: number
      unidade: string
      maxPM: number
      custoFixo: number
      createdAt: Date
    }, ExtArgs["result"]["efeito"]>
    composites: {}
  }

  type EfeitoGetPayload<S extends boolean | null | undefined | EfeitoDefaultArgs> = $Result.GetResult<Prisma.$EfeitoPayload, S>

  type EfeitoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<EfeitoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: EfeitoCountAggregateInputType | true
    }

  export interface EfeitoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Efeito'], meta: { name: 'Efeito' } }
    /**
     * Find zero or one Efeito that matches the filter.
     * @param {EfeitoFindUniqueArgs} args - Arguments to find a Efeito
     * @example
     * // Get one Efeito
     * const efeito = await prisma.efeito.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends EfeitoFindUniqueArgs>(args: SelectSubset<T, EfeitoFindUniqueArgs<ExtArgs>>): Prisma__EfeitoClient<$Result.GetResult<Prisma.$EfeitoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Efeito that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {EfeitoFindUniqueOrThrowArgs} args - Arguments to find a Efeito
     * @example
     * // Get one Efeito
     * const efeito = await prisma.efeito.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends EfeitoFindUniqueOrThrowArgs>(args: SelectSubset<T, EfeitoFindUniqueOrThrowArgs<ExtArgs>>): Prisma__EfeitoClient<$Result.GetResult<Prisma.$EfeitoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Efeito that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EfeitoFindFirstArgs} args - Arguments to find a Efeito
     * @example
     * // Get one Efeito
     * const efeito = await prisma.efeito.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends EfeitoFindFirstArgs>(args?: SelectSubset<T, EfeitoFindFirstArgs<ExtArgs>>): Prisma__EfeitoClient<$Result.GetResult<Prisma.$EfeitoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Efeito that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EfeitoFindFirstOrThrowArgs} args - Arguments to find a Efeito
     * @example
     * // Get one Efeito
     * const efeito = await prisma.efeito.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends EfeitoFindFirstOrThrowArgs>(args?: SelectSubset<T, EfeitoFindFirstOrThrowArgs<ExtArgs>>): Prisma__EfeitoClient<$Result.GetResult<Prisma.$EfeitoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Efeitos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EfeitoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Efeitos
     * const efeitos = await prisma.efeito.findMany()
     * 
     * // Get first 10 Efeitos
     * const efeitos = await prisma.efeito.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const efeitoWithIdOnly = await prisma.efeito.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends EfeitoFindManyArgs>(args?: SelectSubset<T, EfeitoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EfeitoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Efeito.
     * @param {EfeitoCreateArgs} args - Arguments to create a Efeito.
     * @example
     * // Create one Efeito
     * const Efeito = await prisma.efeito.create({
     *   data: {
     *     // ... data to create a Efeito
     *   }
     * })
     * 
     */
    create<T extends EfeitoCreateArgs>(args: SelectSubset<T, EfeitoCreateArgs<ExtArgs>>): Prisma__EfeitoClient<$Result.GetResult<Prisma.$EfeitoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Efeitos.
     * @param {EfeitoCreateManyArgs} args - Arguments to create many Efeitos.
     * @example
     * // Create many Efeitos
     * const efeito = await prisma.efeito.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends EfeitoCreateManyArgs>(args?: SelectSubset<T, EfeitoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Efeitos and returns the data saved in the database.
     * @param {EfeitoCreateManyAndReturnArgs} args - Arguments to create many Efeitos.
     * @example
     * // Create many Efeitos
     * const efeito = await prisma.efeito.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Efeitos and only return the `id`
     * const efeitoWithIdOnly = await prisma.efeito.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends EfeitoCreateManyAndReturnArgs>(args?: SelectSubset<T, EfeitoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EfeitoPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Efeito.
     * @param {EfeitoDeleteArgs} args - Arguments to delete one Efeito.
     * @example
     * // Delete one Efeito
     * const Efeito = await prisma.efeito.delete({
     *   where: {
     *     // ... filter to delete one Efeito
     *   }
     * })
     * 
     */
    delete<T extends EfeitoDeleteArgs>(args: SelectSubset<T, EfeitoDeleteArgs<ExtArgs>>): Prisma__EfeitoClient<$Result.GetResult<Prisma.$EfeitoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Efeito.
     * @param {EfeitoUpdateArgs} args - Arguments to update one Efeito.
     * @example
     * // Update one Efeito
     * const efeito = await prisma.efeito.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends EfeitoUpdateArgs>(args: SelectSubset<T, EfeitoUpdateArgs<ExtArgs>>): Prisma__EfeitoClient<$Result.GetResult<Prisma.$EfeitoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Efeitos.
     * @param {EfeitoDeleteManyArgs} args - Arguments to filter Efeitos to delete.
     * @example
     * // Delete a few Efeitos
     * const { count } = await prisma.efeito.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends EfeitoDeleteManyArgs>(args?: SelectSubset<T, EfeitoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Efeitos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EfeitoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Efeitos
     * const efeito = await prisma.efeito.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends EfeitoUpdateManyArgs>(args: SelectSubset<T, EfeitoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Efeitos and returns the data updated in the database.
     * @param {EfeitoUpdateManyAndReturnArgs} args - Arguments to update many Efeitos.
     * @example
     * // Update many Efeitos
     * const efeito = await prisma.efeito.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Efeitos and only return the `id`
     * const efeitoWithIdOnly = await prisma.efeito.updateManyAndReturn({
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
    updateManyAndReturn<T extends EfeitoUpdateManyAndReturnArgs>(args: SelectSubset<T, EfeitoUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EfeitoPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Efeito.
     * @param {EfeitoUpsertArgs} args - Arguments to update or create a Efeito.
     * @example
     * // Update or create a Efeito
     * const efeito = await prisma.efeito.upsert({
     *   create: {
     *     // ... data to create a Efeito
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Efeito we want to update
     *   }
     * })
     */
    upsert<T extends EfeitoUpsertArgs>(args: SelectSubset<T, EfeitoUpsertArgs<ExtArgs>>): Prisma__EfeitoClient<$Result.GetResult<Prisma.$EfeitoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Efeitos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EfeitoCountArgs} args - Arguments to filter Efeitos to count.
     * @example
     * // Count the number of Efeitos
     * const count = await prisma.efeito.count({
     *   where: {
     *     // ... the filter for the Efeitos we want to count
     *   }
     * })
    **/
    count<T extends EfeitoCountArgs>(
      args?: Subset<T, EfeitoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], EfeitoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Efeito.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EfeitoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends EfeitoAggregateArgs>(args: Subset<T, EfeitoAggregateArgs>): Prisma.PrismaPromise<GetEfeitoAggregateType<T>>

    /**
     * Group by Efeito.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EfeitoGroupByArgs} args - Group by arguments.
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
      T extends EfeitoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: EfeitoGroupByArgs['orderBy'] }
        : { orderBy?: EfeitoGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, EfeitoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEfeitoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Efeito model
   */
  readonly fields: EfeitoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Efeito.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__EfeitoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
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
   * Fields of the Efeito model
   */
  interface EfeitoFieldRefs {
    readonly id: FieldRef<"Efeito", 'String'>
    readonly nome: FieldRef<"Efeito", 'String'>
    readonly key: FieldRef<"Efeito", 'String'>
    readonly descricao: FieldRef<"Efeito", 'String'>
    readonly regra: FieldRef<"Efeito", 'String'>
    readonly multiplicador: FieldRef<"Efeito", 'Float'>
    readonly unidade: FieldRef<"Efeito", 'String'>
    readonly maxPM: FieldRef<"Efeito", 'Int'>
    readonly custoFixo: FieldRef<"Efeito", 'Int'>
    readonly createdAt: FieldRef<"Efeito", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Efeito findUnique
   */
  export type EfeitoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Efeito
     */
    select?: EfeitoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Efeito
     */
    omit?: EfeitoOmit<ExtArgs> | null
    /**
     * Filter, which Efeito to fetch.
     */
    where: EfeitoWhereUniqueInput
  }

  /**
   * Efeito findUniqueOrThrow
   */
  export type EfeitoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Efeito
     */
    select?: EfeitoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Efeito
     */
    omit?: EfeitoOmit<ExtArgs> | null
    /**
     * Filter, which Efeito to fetch.
     */
    where: EfeitoWhereUniqueInput
  }

  /**
   * Efeito findFirst
   */
  export type EfeitoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Efeito
     */
    select?: EfeitoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Efeito
     */
    omit?: EfeitoOmit<ExtArgs> | null
    /**
     * Filter, which Efeito to fetch.
     */
    where?: EfeitoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Efeitos to fetch.
     */
    orderBy?: EfeitoOrderByWithRelationInput | EfeitoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Efeitos.
     */
    cursor?: EfeitoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Efeitos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Efeitos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Efeitos.
     */
    distinct?: EfeitoScalarFieldEnum | EfeitoScalarFieldEnum[]
  }

  /**
   * Efeito findFirstOrThrow
   */
  export type EfeitoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Efeito
     */
    select?: EfeitoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Efeito
     */
    omit?: EfeitoOmit<ExtArgs> | null
    /**
     * Filter, which Efeito to fetch.
     */
    where?: EfeitoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Efeitos to fetch.
     */
    orderBy?: EfeitoOrderByWithRelationInput | EfeitoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Efeitos.
     */
    cursor?: EfeitoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Efeitos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Efeitos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Efeitos.
     */
    distinct?: EfeitoScalarFieldEnum | EfeitoScalarFieldEnum[]
  }

  /**
   * Efeito findMany
   */
  export type EfeitoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Efeito
     */
    select?: EfeitoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Efeito
     */
    omit?: EfeitoOmit<ExtArgs> | null
    /**
     * Filter, which Efeitos to fetch.
     */
    where?: EfeitoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Efeitos to fetch.
     */
    orderBy?: EfeitoOrderByWithRelationInput | EfeitoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Efeitos.
     */
    cursor?: EfeitoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Efeitos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Efeitos.
     */
    skip?: number
    distinct?: EfeitoScalarFieldEnum | EfeitoScalarFieldEnum[]
  }

  /**
   * Efeito create
   */
  export type EfeitoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Efeito
     */
    select?: EfeitoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Efeito
     */
    omit?: EfeitoOmit<ExtArgs> | null
    /**
     * The data needed to create a Efeito.
     */
    data: XOR<EfeitoCreateInput, EfeitoUncheckedCreateInput>
  }

  /**
   * Efeito createMany
   */
  export type EfeitoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Efeitos.
     */
    data: EfeitoCreateManyInput | EfeitoCreateManyInput[]
  }

  /**
   * Efeito createManyAndReturn
   */
  export type EfeitoCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Efeito
     */
    select?: EfeitoSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Efeito
     */
    omit?: EfeitoOmit<ExtArgs> | null
    /**
     * The data used to create many Efeitos.
     */
    data: EfeitoCreateManyInput | EfeitoCreateManyInput[]
  }

  /**
   * Efeito update
   */
  export type EfeitoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Efeito
     */
    select?: EfeitoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Efeito
     */
    omit?: EfeitoOmit<ExtArgs> | null
    /**
     * The data needed to update a Efeito.
     */
    data: XOR<EfeitoUpdateInput, EfeitoUncheckedUpdateInput>
    /**
     * Choose, which Efeito to update.
     */
    where: EfeitoWhereUniqueInput
  }

  /**
   * Efeito updateMany
   */
  export type EfeitoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Efeitos.
     */
    data: XOR<EfeitoUpdateManyMutationInput, EfeitoUncheckedUpdateManyInput>
    /**
     * Filter which Efeitos to update
     */
    where?: EfeitoWhereInput
    /**
     * Limit how many Efeitos to update.
     */
    limit?: number
  }

  /**
   * Efeito updateManyAndReturn
   */
  export type EfeitoUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Efeito
     */
    select?: EfeitoSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Efeito
     */
    omit?: EfeitoOmit<ExtArgs> | null
    /**
     * The data used to update Efeitos.
     */
    data: XOR<EfeitoUpdateManyMutationInput, EfeitoUncheckedUpdateManyInput>
    /**
     * Filter which Efeitos to update
     */
    where?: EfeitoWhereInput
    /**
     * Limit how many Efeitos to update.
     */
    limit?: number
  }

  /**
   * Efeito upsert
   */
  export type EfeitoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Efeito
     */
    select?: EfeitoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Efeito
     */
    omit?: EfeitoOmit<ExtArgs> | null
    /**
     * The filter to search for the Efeito to update in case it exists.
     */
    where: EfeitoWhereUniqueInput
    /**
     * In case the Efeito found by the `where` argument doesn't exist, create a new Efeito with this data.
     */
    create: XOR<EfeitoCreateInput, EfeitoUncheckedCreateInput>
    /**
     * In case the Efeito was found with the provided `where` argument, update it with this data.
     */
    update: XOR<EfeitoUpdateInput, EfeitoUncheckedUpdateInput>
  }

  /**
   * Efeito delete
   */
  export type EfeitoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Efeito
     */
    select?: EfeitoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Efeito
     */
    omit?: EfeitoOmit<ExtArgs> | null
    /**
     * Filter which Efeito to delete.
     */
    where: EfeitoWhereUniqueInput
  }

  /**
   * Efeito deleteMany
   */
  export type EfeitoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Efeitos to delete
     */
    where?: EfeitoWhereInput
    /**
     * Limit how many Efeitos to delete.
     */
    limit?: number
  }

  /**
   * Efeito without action
   */
  export type EfeitoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Efeito
     */
    select?: EfeitoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Efeito
     */
    omit?: EfeitoOmit<ExtArgs> | null
  }


  /**
   * Model Talento
   */

  export type AggregateTalento = {
    _count: TalentoCountAggregateOutputType | null
    _min: TalentoMinAggregateOutputType | null
    _max: TalentoMaxAggregateOutputType | null
  }

  export type TalentoMinAggregateOutputType = {
    id: string | null
    nome: string | null
    descricao: string | null
    createdAt: Date | null
  }

  export type TalentoMaxAggregateOutputType = {
    id: string | null
    nome: string | null
    descricao: string | null
    createdAt: Date | null
  }

  export type TalentoCountAggregateOutputType = {
    id: number
    nome: number
    descricao: number
    createdAt: number
    _all: number
  }


  export type TalentoMinAggregateInputType = {
    id?: true
    nome?: true
    descricao?: true
    createdAt?: true
  }

  export type TalentoMaxAggregateInputType = {
    id?: true
    nome?: true
    descricao?: true
    createdAt?: true
  }

  export type TalentoCountAggregateInputType = {
    id?: true
    nome?: true
    descricao?: true
    createdAt?: true
    _all?: true
  }

  export type TalentoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Talento to aggregate.
     */
    where?: TalentoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Talentos to fetch.
     */
    orderBy?: TalentoOrderByWithRelationInput | TalentoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TalentoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Talentos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Talentos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Talentos
    **/
    _count?: true | TalentoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TalentoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TalentoMaxAggregateInputType
  }

  export type GetTalentoAggregateType<T extends TalentoAggregateArgs> = {
        [P in keyof T & keyof AggregateTalento]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTalento[P]>
      : GetScalarType<T[P], AggregateTalento[P]>
  }




  export type TalentoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TalentoWhereInput
    orderBy?: TalentoOrderByWithAggregationInput | TalentoOrderByWithAggregationInput[]
    by: TalentoScalarFieldEnum[] | TalentoScalarFieldEnum
    having?: TalentoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TalentoCountAggregateInputType | true
    _min?: TalentoMinAggregateInputType
    _max?: TalentoMaxAggregateInputType
  }

  export type TalentoGroupByOutputType = {
    id: string
    nome: string
    descricao: string
    createdAt: Date
    _count: TalentoCountAggregateOutputType | null
    _min: TalentoMinAggregateOutputType | null
    _max: TalentoMaxAggregateOutputType | null
  }

  type GetTalentoGroupByPayload<T extends TalentoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TalentoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TalentoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TalentoGroupByOutputType[P]>
            : GetScalarType<T[P], TalentoGroupByOutputType[P]>
        }
      >
    >


  export type TalentoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nome?: boolean
    descricao?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["talento"]>

  export type TalentoSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nome?: boolean
    descricao?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["talento"]>

  export type TalentoSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nome?: boolean
    descricao?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["talento"]>

  export type TalentoSelectScalar = {
    id?: boolean
    nome?: boolean
    descricao?: boolean
    createdAt?: boolean
  }

  export type TalentoOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nome" | "descricao" | "createdAt", ExtArgs["result"]["talento"]>

  export type $TalentoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Talento"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      nome: string
      descricao: string
      createdAt: Date
    }, ExtArgs["result"]["talento"]>
    composites: {}
  }

  type TalentoGetPayload<S extends boolean | null | undefined | TalentoDefaultArgs> = $Result.GetResult<Prisma.$TalentoPayload, S>

  type TalentoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TalentoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TalentoCountAggregateInputType | true
    }

  export interface TalentoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Talento'], meta: { name: 'Talento' } }
    /**
     * Find zero or one Talento that matches the filter.
     * @param {TalentoFindUniqueArgs} args - Arguments to find a Talento
     * @example
     * // Get one Talento
     * const talento = await prisma.talento.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TalentoFindUniqueArgs>(args: SelectSubset<T, TalentoFindUniqueArgs<ExtArgs>>): Prisma__TalentoClient<$Result.GetResult<Prisma.$TalentoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Talento that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TalentoFindUniqueOrThrowArgs} args - Arguments to find a Talento
     * @example
     * // Get one Talento
     * const talento = await prisma.talento.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TalentoFindUniqueOrThrowArgs>(args: SelectSubset<T, TalentoFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TalentoClient<$Result.GetResult<Prisma.$TalentoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Talento that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TalentoFindFirstArgs} args - Arguments to find a Talento
     * @example
     * // Get one Talento
     * const talento = await prisma.talento.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TalentoFindFirstArgs>(args?: SelectSubset<T, TalentoFindFirstArgs<ExtArgs>>): Prisma__TalentoClient<$Result.GetResult<Prisma.$TalentoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Talento that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TalentoFindFirstOrThrowArgs} args - Arguments to find a Talento
     * @example
     * // Get one Talento
     * const talento = await prisma.talento.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TalentoFindFirstOrThrowArgs>(args?: SelectSubset<T, TalentoFindFirstOrThrowArgs<ExtArgs>>): Prisma__TalentoClient<$Result.GetResult<Prisma.$TalentoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Talentos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TalentoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Talentos
     * const talentos = await prisma.talento.findMany()
     * 
     * // Get first 10 Talentos
     * const talentos = await prisma.talento.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const talentoWithIdOnly = await prisma.talento.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TalentoFindManyArgs>(args?: SelectSubset<T, TalentoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TalentoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Talento.
     * @param {TalentoCreateArgs} args - Arguments to create a Talento.
     * @example
     * // Create one Talento
     * const Talento = await prisma.talento.create({
     *   data: {
     *     // ... data to create a Talento
     *   }
     * })
     * 
     */
    create<T extends TalentoCreateArgs>(args: SelectSubset<T, TalentoCreateArgs<ExtArgs>>): Prisma__TalentoClient<$Result.GetResult<Prisma.$TalentoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Talentos.
     * @param {TalentoCreateManyArgs} args - Arguments to create many Talentos.
     * @example
     * // Create many Talentos
     * const talento = await prisma.talento.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TalentoCreateManyArgs>(args?: SelectSubset<T, TalentoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Talentos and returns the data saved in the database.
     * @param {TalentoCreateManyAndReturnArgs} args - Arguments to create many Talentos.
     * @example
     * // Create many Talentos
     * const talento = await prisma.talento.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Talentos and only return the `id`
     * const talentoWithIdOnly = await prisma.talento.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TalentoCreateManyAndReturnArgs>(args?: SelectSubset<T, TalentoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TalentoPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Talento.
     * @param {TalentoDeleteArgs} args - Arguments to delete one Talento.
     * @example
     * // Delete one Talento
     * const Talento = await prisma.talento.delete({
     *   where: {
     *     // ... filter to delete one Talento
     *   }
     * })
     * 
     */
    delete<T extends TalentoDeleteArgs>(args: SelectSubset<T, TalentoDeleteArgs<ExtArgs>>): Prisma__TalentoClient<$Result.GetResult<Prisma.$TalentoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Talento.
     * @param {TalentoUpdateArgs} args - Arguments to update one Talento.
     * @example
     * // Update one Talento
     * const talento = await prisma.talento.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TalentoUpdateArgs>(args: SelectSubset<T, TalentoUpdateArgs<ExtArgs>>): Prisma__TalentoClient<$Result.GetResult<Prisma.$TalentoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Talentos.
     * @param {TalentoDeleteManyArgs} args - Arguments to filter Talentos to delete.
     * @example
     * // Delete a few Talentos
     * const { count } = await prisma.talento.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TalentoDeleteManyArgs>(args?: SelectSubset<T, TalentoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Talentos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TalentoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Talentos
     * const talento = await prisma.talento.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TalentoUpdateManyArgs>(args: SelectSubset<T, TalentoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Talentos and returns the data updated in the database.
     * @param {TalentoUpdateManyAndReturnArgs} args - Arguments to update many Talentos.
     * @example
     * // Update many Talentos
     * const talento = await prisma.talento.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Talentos and only return the `id`
     * const talentoWithIdOnly = await prisma.talento.updateManyAndReturn({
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
    updateManyAndReturn<T extends TalentoUpdateManyAndReturnArgs>(args: SelectSubset<T, TalentoUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TalentoPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Talento.
     * @param {TalentoUpsertArgs} args - Arguments to update or create a Talento.
     * @example
     * // Update or create a Talento
     * const talento = await prisma.talento.upsert({
     *   create: {
     *     // ... data to create a Talento
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Talento we want to update
     *   }
     * })
     */
    upsert<T extends TalentoUpsertArgs>(args: SelectSubset<T, TalentoUpsertArgs<ExtArgs>>): Prisma__TalentoClient<$Result.GetResult<Prisma.$TalentoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Talentos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TalentoCountArgs} args - Arguments to filter Talentos to count.
     * @example
     * // Count the number of Talentos
     * const count = await prisma.talento.count({
     *   where: {
     *     // ... the filter for the Talentos we want to count
     *   }
     * })
    **/
    count<T extends TalentoCountArgs>(
      args?: Subset<T, TalentoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TalentoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Talento.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TalentoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends TalentoAggregateArgs>(args: Subset<T, TalentoAggregateArgs>): Prisma.PrismaPromise<GetTalentoAggregateType<T>>

    /**
     * Group by Talento.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TalentoGroupByArgs} args - Group by arguments.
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
      T extends TalentoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TalentoGroupByArgs['orderBy'] }
        : { orderBy?: TalentoGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, TalentoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTalentoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Talento model
   */
  readonly fields: TalentoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Talento.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TalentoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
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
   * Fields of the Talento model
   */
  interface TalentoFieldRefs {
    readonly id: FieldRef<"Talento", 'String'>
    readonly nome: FieldRef<"Talento", 'String'>
    readonly descricao: FieldRef<"Talento", 'String'>
    readonly createdAt: FieldRef<"Talento", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Talento findUnique
   */
  export type TalentoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Talento
     */
    select?: TalentoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Talento
     */
    omit?: TalentoOmit<ExtArgs> | null
    /**
     * Filter, which Talento to fetch.
     */
    where: TalentoWhereUniqueInput
  }

  /**
   * Talento findUniqueOrThrow
   */
  export type TalentoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Talento
     */
    select?: TalentoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Talento
     */
    omit?: TalentoOmit<ExtArgs> | null
    /**
     * Filter, which Talento to fetch.
     */
    where: TalentoWhereUniqueInput
  }

  /**
   * Talento findFirst
   */
  export type TalentoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Talento
     */
    select?: TalentoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Talento
     */
    omit?: TalentoOmit<ExtArgs> | null
    /**
     * Filter, which Talento to fetch.
     */
    where?: TalentoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Talentos to fetch.
     */
    orderBy?: TalentoOrderByWithRelationInput | TalentoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Talentos.
     */
    cursor?: TalentoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Talentos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Talentos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Talentos.
     */
    distinct?: TalentoScalarFieldEnum | TalentoScalarFieldEnum[]
  }

  /**
   * Talento findFirstOrThrow
   */
  export type TalentoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Talento
     */
    select?: TalentoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Talento
     */
    omit?: TalentoOmit<ExtArgs> | null
    /**
     * Filter, which Talento to fetch.
     */
    where?: TalentoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Talentos to fetch.
     */
    orderBy?: TalentoOrderByWithRelationInput | TalentoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Talentos.
     */
    cursor?: TalentoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Talentos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Talentos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Talentos.
     */
    distinct?: TalentoScalarFieldEnum | TalentoScalarFieldEnum[]
  }

  /**
   * Talento findMany
   */
  export type TalentoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Talento
     */
    select?: TalentoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Talento
     */
    omit?: TalentoOmit<ExtArgs> | null
    /**
     * Filter, which Talentos to fetch.
     */
    where?: TalentoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Talentos to fetch.
     */
    orderBy?: TalentoOrderByWithRelationInput | TalentoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Talentos.
     */
    cursor?: TalentoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Talentos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Talentos.
     */
    skip?: number
    distinct?: TalentoScalarFieldEnum | TalentoScalarFieldEnum[]
  }

  /**
   * Talento create
   */
  export type TalentoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Talento
     */
    select?: TalentoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Talento
     */
    omit?: TalentoOmit<ExtArgs> | null
    /**
     * The data needed to create a Talento.
     */
    data: XOR<TalentoCreateInput, TalentoUncheckedCreateInput>
  }

  /**
   * Talento createMany
   */
  export type TalentoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Talentos.
     */
    data: TalentoCreateManyInput | TalentoCreateManyInput[]
  }

  /**
   * Talento createManyAndReturn
   */
  export type TalentoCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Talento
     */
    select?: TalentoSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Talento
     */
    omit?: TalentoOmit<ExtArgs> | null
    /**
     * The data used to create many Talentos.
     */
    data: TalentoCreateManyInput | TalentoCreateManyInput[]
  }

  /**
   * Talento update
   */
  export type TalentoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Talento
     */
    select?: TalentoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Talento
     */
    omit?: TalentoOmit<ExtArgs> | null
    /**
     * The data needed to update a Talento.
     */
    data: XOR<TalentoUpdateInput, TalentoUncheckedUpdateInput>
    /**
     * Choose, which Talento to update.
     */
    where: TalentoWhereUniqueInput
  }

  /**
   * Talento updateMany
   */
  export type TalentoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Talentos.
     */
    data: XOR<TalentoUpdateManyMutationInput, TalentoUncheckedUpdateManyInput>
    /**
     * Filter which Talentos to update
     */
    where?: TalentoWhereInput
    /**
     * Limit how many Talentos to update.
     */
    limit?: number
  }

  /**
   * Talento updateManyAndReturn
   */
  export type TalentoUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Talento
     */
    select?: TalentoSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Talento
     */
    omit?: TalentoOmit<ExtArgs> | null
    /**
     * The data used to update Talentos.
     */
    data: XOR<TalentoUpdateManyMutationInput, TalentoUncheckedUpdateManyInput>
    /**
     * Filter which Talentos to update
     */
    where?: TalentoWhereInput
    /**
     * Limit how many Talentos to update.
     */
    limit?: number
  }

  /**
   * Talento upsert
   */
  export type TalentoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Talento
     */
    select?: TalentoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Talento
     */
    omit?: TalentoOmit<ExtArgs> | null
    /**
     * The filter to search for the Talento to update in case it exists.
     */
    where: TalentoWhereUniqueInput
    /**
     * In case the Talento found by the `where` argument doesn't exist, create a new Talento with this data.
     */
    create: XOR<TalentoCreateInput, TalentoUncheckedCreateInput>
    /**
     * In case the Talento was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TalentoUpdateInput, TalentoUncheckedUpdateInput>
  }

  /**
   * Talento delete
   */
  export type TalentoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Talento
     */
    select?: TalentoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Talento
     */
    omit?: TalentoOmit<ExtArgs> | null
    /**
     * Filter which Talento to delete.
     */
    where: TalentoWhereUniqueInput
  }

  /**
   * Talento deleteMany
   */
  export type TalentoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Talentos to delete
     */
    where?: TalentoWhereInput
    /**
     * Limit how many Talentos to delete.
     */
    limit?: number
  }

  /**
   * Talento without action
   */
  export type TalentoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Talento
     */
    select?: TalentoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Talento
     */
    omit?: TalentoOmit<ExtArgs> | null
  }


  /**
   * Model Item
   */

  export type AggregateItem = {
    _count: ItemCountAggregateOutputType | null
    _avg: ItemAvgAggregateOutputType | null
    _sum: ItemSumAggregateOutputType | null
    _min: ItemMinAggregateOutputType | null
    _max: ItemMaxAggregateOutputType | null
  }

  export type ItemAvgAggregateOutputType = {
    peso: number | null
  }

  export type ItemSumAggregateOutputType = {
    peso: number | null
  }

  export type ItemMinAggregateOutputType = {
    id: string | null
    nome: string | null
    descricao: string | null
    peso: number | null
    valor: string | null
    createdAt: Date | null
  }

  export type ItemMaxAggregateOutputType = {
    id: string | null
    nome: string | null
    descricao: string | null
    peso: number | null
    valor: string | null
    createdAt: Date | null
  }

  export type ItemCountAggregateOutputType = {
    id: number
    nome: number
    descricao: number
    peso: number
    valor: number
    createdAt: number
    _all: number
  }


  export type ItemAvgAggregateInputType = {
    peso?: true
  }

  export type ItemSumAggregateInputType = {
    peso?: true
  }

  export type ItemMinAggregateInputType = {
    id?: true
    nome?: true
    descricao?: true
    peso?: true
    valor?: true
    createdAt?: true
  }

  export type ItemMaxAggregateInputType = {
    id?: true
    nome?: true
    descricao?: true
    peso?: true
    valor?: true
    createdAt?: true
  }

  export type ItemCountAggregateInputType = {
    id?: true
    nome?: true
    descricao?: true
    peso?: true
    valor?: true
    createdAt?: true
    _all?: true
  }

  export type ItemAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Item to aggregate.
     */
    where?: ItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Items to fetch.
     */
    orderBy?: ItemOrderByWithRelationInput | ItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Items from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Items.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Items
    **/
    _count?: true | ItemCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ItemAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ItemSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ItemMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ItemMaxAggregateInputType
  }

  export type GetItemAggregateType<T extends ItemAggregateArgs> = {
        [P in keyof T & keyof AggregateItem]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateItem[P]>
      : GetScalarType<T[P], AggregateItem[P]>
  }




  export type ItemGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ItemWhereInput
    orderBy?: ItemOrderByWithAggregationInput | ItemOrderByWithAggregationInput[]
    by: ItemScalarFieldEnum[] | ItemScalarFieldEnum
    having?: ItemScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ItemCountAggregateInputType | true
    _avg?: ItemAvgAggregateInputType
    _sum?: ItemSumAggregateInputType
    _min?: ItemMinAggregateInputType
    _max?: ItemMaxAggregateInputType
  }

  export type ItemGroupByOutputType = {
    id: string
    nome: string
    descricao: string
    peso: number
    valor: string
    createdAt: Date
    _count: ItemCountAggregateOutputType | null
    _avg: ItemAvgAggregateOutputType | null
    _sum: ItemSumAggregateOutputType | null
    _min: ItemMinAggregateOutputType | null
    _max: ItemMaxAggregateOutputType | null
  }

  type GetItemGroupByPayload<T extends ItemGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ItemGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ItemGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ItemGroupByOutputType[P]>
            : GetScalarType<T[P], ItemGroupByOutputType[P]>
        }
      >
    >


  export type ItemSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nome?: boolean
    descricao?: boolean
    peso?: boolean
    valor?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["item"]>

  export type ItemSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nome?: boolean
    descricao?: boolean
    peso?: boolean
    valor?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["item"]>

  export type ItemSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nome?: boolean
    descricao?: boolean
    peso?: boolean
    valor?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["item"]>

  export type ItemSelectScalar = {
    id?: boolean
    nome?: boolean
    descricao?: boolean
    peso?: boolean
    valor?: boolean
    createdAt?: boolean
  }

  export type ItemOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nome" | "descricao" | "peso" | "valor" | "createdAt", ExtArgs["result"]["item"]>

  export type $ItemPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Item"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      nome: string
      descricao: string
      peso: number
      valor: string
      createdAt: Date
    }, ExtArgs["result"]["item"]>
    composites: {}
  }

  type ItemGetPayload<S extends boolean | null | undefined | ItemDefaultArgs> = $Result.GetResult<Prisma.$ItemPayload, S>

  type ItemCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ItemFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ItemCountAggregateInputType | true
    }

  export interface ItemDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Item'], meta: { name: 'Item' } }
    /**
     * Find zero or one Item that matches the filter.
     * @param {ItemFindUniqueArgs} args - Arguments to find a Item
     * @example
     * // Get one Item
     * const item = await prisma.item.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ItemFindUniqueArgs>(args: SelectSubset<T, ItemFindUniqueArgs<ExtArgs>>): Prisma__ItemClient<$Result.GetResult<Prisma.$ItemPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Item that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ItemFindUniqueOrThrowArgs} args - Arguments to find a Item
     * @example
     * // Get one Item
     * const item = await prisma.item.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ItemFindUniqueOrThrowArgs>(args: SelectSubset<T, ItemFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ItemClient<$Result.GetResult<Prisma.$ItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Item that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItemFindFirstArgs} args - Arguments to find a Item
     * @example
     * // Get one Item
     * const item = await prisma.item.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ItemFindFirstArgs>(args?: SelectSubset<T, ItemFindFirstArgs<ExtArgs>>): Prisma__ItemClient<$Result.GetResult<Prisma.$ItemPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Item that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItemFindFirstOrThrowArgs} args - Arguments to find a Item
     * @example
     * // Get one Item
     * const item = await prisma.item.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ItemFindFirstOrThrowArgs>(args?: SelectSubset<T, ItemFindFirstOrThrowArgs<ExtArgs>>): Prisma__ItemClient<$Result.GetResult<Prisma.$ItemPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Items that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItemFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Items
     * const items = await prisma.item.findMany()
     * 
     * // Get first 10 Items
     * const items = await prisma.item.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const itemWithIdOnly = await prisma.item.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ItemFindManyArgs>(args?: SelectSubset<T, ItemFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Item.
     * @param {ItemCreateArgs} args - Arguments to create a Item.
     * @example
     * // Create one Item
     * const Item = await prisma.item.create({
     *   data: {
     *     // ... data to create a Item
     *   }
     * })
     * 
     */
    create<T extends ItemCreateArgs>(args: SelectSubset<T, ItemCreateArgs<ExtArgs>>): Prisma__ItemClient<$Result.GetResult<Prisma.$ItemPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Items.
     * @param {ItemCreateManyArgs} args - Arguments to create many Items.
     * @example
     * // Create many Items
     * const item = await prisma.item.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ItemCreateManyArgs>(args?: SelectSubset<T, ItemCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Items and returns the data saved in the database.
     * @param {ItemCreateManyAndReturnArgs} args - Arguments to create many Items.
     * @example
     * // Create many Items
     * const item = await prisma.item.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Items and only return the `id`
     * const itemWithIdOnly = await prisma.item.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ItemCreateManyAndReturnArgs>(args?: SelectSubset<T, ItemCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ItemPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Item.
     * @param {ItemDeleteArgs} args - Arguments to delete one Item.
     * @example
     * // Delete one Item
     * const Item = await prisma.item.delete({
     *   where: {
     *     // ... filter to delete one Item
     *   }
     * })
     * 
     */
    delete<T extends ItemDeleteArgs>(args: SelectSubset<T, ItemDeleteArgs<ExtArgs>>): Prisma__ItemClient<$Result.GetResult<Prisma.$ItemPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Item.
     * @param {ItemUpdateArgs} args - Arguments to update one Item.
     * @example
     * // Update one Item
     * const item = await prisma.item.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ItemUpdateArgs>(args: SelectSubset<T, ItemUpdateArgs<ExtArgs>>): Prisma__ItemClient<$Result.GetResult<Prisma.$ItemPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Items.
     * @param {ItemDeleteManyArgs} args - Arguments to filter Items to delete.
     * @example
     * // Delete a few Items
     * const { count } = await prisma.item.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ItemDeleteManyArgs>(args?: SelectSubset<T, ItemDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Items.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItemUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Items
     * const item = await prisma.item.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ItemUpdateManyArgs>(args: SelectSubset<T, ItemUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Items and returns the data updated in the database.
     * @param {ItemUpdateManyAndReturnArgs} args - Arguments to update many Items.
     * @example
     * // Update many Items
     * const item = await prisma.item.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Items and only return the `id`
     * const itemWithIdOnly = await prisma.item.updateManyAndReturn({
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
    updateManyAndReturn<T extends ItemUpdateManyAndReturnArgs>(args: SelectSubset<T, ItemUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ItemPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Item.
     * @param {ItemUpsertArgs} args - Arguments to update or create a Item.
     * @example
     * // Update or create a Item
     * const item = await prisma.item.upsert({
     *   create: {
     *     // ... data to create a Item
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Item we want to update
     *   }
     * })
     */
    upsert<T extends ItemUpsertArgs>(args: SelectSubset<T, ItemUpsertArgs<ExtArgs>>): Prisma__ItemClient<$Result.GetResult<Prisma.$ItemPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Items.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItemCountArgs} args - Arguments to filter Items to count.
     * @example
     * // Count the number of Items
     * const count = await prisma.item.count({
     *   where: {
     *     // ... the filter for the Items we want to count
     *   }
     * })
    **/
    count<T extends ItemCountArgs>(
      args?: Subset<T, ItemCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ItemCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Item.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItemAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ItemAggregateArgs>(args: Subset<T, ItemAggregateArgs>): Prisma.PrismaPromise<GetItemAggregateType<T>>

    /**
     * Group by Item.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItemGroupByArgs} args - Group by arguments.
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
      T extends ItemGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ItemGroupByArgs['orderBy'] }
        : { orderBy?: ItemGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ItemGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetItemGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Item model
   */
  readonly fields: ItemFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Item.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ItemClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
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
   * Fields of the Item model
   */
  interface ItemFieldRefs {
    readonly id: FieldRef<"Item", 'String'>
    readonly nome: FieldRef<"Item", 'String'>
    readonly descricao: FieldRef<"Item", 'String'>
    readonly peso: FieldRef<"Item", 'Float'>
    readonly valor: FieldRef<"Item", 'String'>
    readonly createdAt: FieldRef<"Item", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Item findUnique
   */
  export type ItemFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Item
     */
    select?: ItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Item
     */
    omit?: ItemOmit<ExtArgs> | null
    /**
     * Filter, which Item to fetch.
     */
    where: ItemWhereUniqueInput
  }

  /**
   * Item findUniqueOrThrow
   */
  export type ItemFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Item
     */
    select?: ItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Item
     */
    omit?: ItemOmit<ExtArgs> | null
    /**
     * Filter, which Item to fetch.
     */
    where: ItemWhereUniqueInput
  }

  /**
   * Item findFirst
   */
  export type ItemFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Item
     */
    select?: ItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Item
     */
    omit?: ItemOmit<ExtArgs> | null
    /**
     * Filter, which Item to fetch.
     */
    where?: ItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Items to fetch.
     */
    orderBy?: ItemOrderByWithRelationInput | ItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Items.
     */
    cursor?: ItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Items from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Items.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Items.
     */
    distinct?: ItemScalarFieldEnum | ItemScalarFieldEnum[]
  }

  /**
   * Item findFirstOrThrow
   */
  export type ItemFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Item
     */
    select?: ItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Item
     */
    omit?: ItemOmit<ExtArgs> | null
    /**
     * Filter, which Item to fetch.
     */
    where?: ItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Items to fetch.
     */
    orderBy?: ItemOrderByWithRelationInput | ItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Items.
     */
    cursor?: ItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Items from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Items.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Items.
     */
    distinct?: ItemScalarFieldEnum | ItemScalarFieldEnum[]
  }

  /**
   * Item findMany
   */
  export type ItemFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Item
     */
    select?: ItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Item
     */
    omit?: ItemOmit<ExtArgs> | null
    /**
     * Filter, which Items to fetch.
     */
    where?: ItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Items to fetch.
     */
    orderBy?: ItemOrderByWithRelationInput | ItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Items.
     */
    cursor?: ItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Items from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Items.
     */
    skip?: number
    distinct?: ItemScalarFieldEnum | ItemScalarFieldEnum[]
  }

  /**
   * Item create
   */
  export type ItemCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Item
     */
    select?: ItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Item
     */
    omit?: ItemOmit<ExtArgs> | null
    /**
     * The data needed to create a Item.
     */
    data: XOR<ItemCreateInput, ItemUncheckedCreateInput>
  }

  /**
   * Item createMany
   */
  export type ItemCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Items.
     */
    data: ItemCreateManyInput | ItemCreateManyInput[]
  }

  /**
   * Item createManyAndReturn
   */
  export type ItemCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Item
     */
    select?: ItemSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Item
     */
    omit?: ItemOmit<ExtArgs> | null
    /**
     * The data used to create many Items.
     */
    data: ItemCreateManyInput | ItemCreateManyInput[]
  }

  /**
   * Item update
   */
  export type ItemUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Item
     */
    select?: ItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Item
     */
    omit?: ItemOmit<ExtArgs> | null
    /**
     * The data needed to update a Item.
     */
    data: XOR<ItemUpdateInput, ItemUncheckedUpdateInput>
    /**
     * Choose, which Item to update.
     */
    where: ItemWhereUniqueInput
  }

  /**
   * Item updateMany
   */
  export type ItemUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Items.
     */
    data: XOR<ItemUpdateManyMutationInput, ItemUncheckedUpdateManyInput>
    /**
     * Filter which Items to update
     */
    where?: ItemWhereInput
    /**
     * Limit how many Items to update.
     */
    limit?: number
  }

  /**
   * Item updateManyAndReturn
   */
  export type ItemUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Item
     */
    select?: ItemSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Item
     */
    omit?: ItemOmit<ExtArgs> | null
    /**
     * The data used to update Items.
     */
    data: XOR<ItemUpdateManyMutationInput, ItemUncheckedUpdateManyInput>
    /**
     * Filter which Items to update
     */
    where?: ItemWhereInput
    /**
     * Limit how many Items to update.
     */
    limit?: number
  }

  /**
   * Item upsert
   */
  export type ItemUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Item
     */
    select?: ItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Item
     */
    omit?: ItemOmit<ExtArgs> | null
    /**
     * The filter to search for the Item to update in case it exists.
     */
    where: ItemWhereUniqueInput
    /**
     * In case the Item found by the `where` argument doesn't exist, create a new Item with this data.
     */
    create: XOR<ItemCreateInput, ItemUncheckedCreateInput>
    /**
     * In case the Item was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ItemUpdateInput, ItemUncheckedUpdateInput>
  }

  /**
   * Item delete
   */
  export type ItemDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Item
     */
    select?: ItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Item
     */
    omit?: ItemOmit<ExtArgs> | null
    /**
     * Filter which Item to delete.
     */
    where: ItemWhereUniqueInput
  }

  /**
   * Item deleteMany
   */
  export type ItemDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Items to delete
     */
    where?: ItemWhereInput
    /**
     * Limit how many Items to delete.
     */
    limit?: number
  }

  /**
   * Item without action
   */
  export type ItemDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Item
     */
    select?: ItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Item
     */
    omit?: ItemOmit<ExtArgs> | null
  }


  /**
   * Model Monstro
   */

  export type AggregateMonstro = {
    _count: MonstroCountAggregateOutputType | null
    _avg: MonstroAvgAggregateOutputType | null
    _sum: MonstroSumAggregateOutputType | null
    _min: MonstroMinAggregateOutputType | null
    _max: MonstroMaxAggregateOutputType | null
  }

  export type MonstroAvgAggregateOutputType = {
    forca: number | null
    agilidade: number | null
    intelecto: number | null
    pvAtual: number | null
    pvMax: number | null
    defesa: number | null
  }

  export type MonstroSumAggregateOutputType = {
    forca: number | null
    agilidade: number | null
    intelecto: number | null
    pvAtual: number | null
    pvMax: number | null
    defesa: number | null
  }

  export type MonstroMinAggregateOutputType = {
    id: string | null
    nome: string | null
    nd: string | null
    tipo: string | null
    forca: number | null
    agilidade: number | null
    intelecto: number | null
    pvAtual: number | null
    pvMax: number | null
    defesa: number | null
    dadosExtras: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type MonstroMaxAggregateOutputType = {
    id: string | null
    nome: string | null
    nd: string | null
    tipo: string | null
    forca: number | null
    agilidade: number | null
    intelecto: number | null
    pvAtual: number | null
    pvMax: number | null
    defesa: number | null
    dadosExtras: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type MonstroCountAggregateOutputType = {
    id: number
    nome: number
    nd: number
    tipo: number
    forca: number
    agilidade: number
    intelecto: number
    pvAtual: number
    pvMax: number
    defesa: number
    dadosExtras: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type MonstroAvgAggregateInputType = {
    forca?: true
    agilidade?: true
    intelecto?: true
    pvAtual?: true
    pvMax?: true
    defesa?: true
  }

  export type MonstroSumAggregateInputType = {
    forca?: true
    agilidade?: true
    intelecto?: true
    pvAtual?: true
    pvMax?: true
    defesa?: true
  }

  export type MonstroMinAggregateInputType = {
    id?: true
    nome?: true
    nd?: true
    tipo?: true
    forca?: true
    agilidade?: true
    intelecto?: true
    pvAtual?: true
    pvMax?: true
    defesa?: true
    dadosExtras?: true
    createdAt?: true
    updatedAt?: true
  }

  export type MonstroMaxAggregateInputType = {
    id?: true
    nome?: true
    nd?: true
    tipo?: true
    forca?: true
    agilidade?: true
    intelecto?: true
    pvAtual?: true
    pvMax?: true
    defesa?: true
    dadosExtras?: true
    createdAt?: true
    updatedAt?: true
  }

  export type MonstroCountAggregateInputType = {
    id?: true
    nome?: true
    nd?: true
    tipo?: true
    forca?: true
    agilidade?: true
    intelecto?: true
    pvAtual?: true
    pvMax?: true
    defesa?: true
    dadosExtras?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type MonstroAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Monstro to aggregate.
     */
    where?: MonstroWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Monstros to fetch.
     */
    orderBy?: MonstroOrderByWithRelationInput | MonstroOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MonstroWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Monstros from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Monstros.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Monstros
    **/
    _count?: true | MonstroCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: MonstroAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: MonstroSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MonstroMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MonstroMaxAggregateInputType
  }

  export type GetMonstroAggregateType<T extends MonstroAggregateArgs> = {
        [P in keyof T & keyof AggregateMonstro]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMonstro[P]>
      : GetScalarType<T[P], AggregateMonstro[P]>
  }




  export type MonstroGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MonstroWhereInput
    orderBy?: MonstroOrderByWithAggregationInput | MonstroOrderByWithAggregationInput[]
    by: MonstroScalarFieldEnum[] | MonstroScalarFieldEnum
    having?: MonstroScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MonstroCountAggregateInputType | true
    _avg?: MonstroAvgAggregateInputType
    _sum?: MonstroSumAggregateInputType
    _min?: MonstroMinAggregateInputType
    _max?: MonstroMaxAggregateInputType
  }

  export type MonstroGroupByOutputType = {
    id: string
    nome: string
    nd: string
    tipo: string
    forca: number
    agilidade: number
    intelecto: number
    pvAtual: number
    pvMax: number
    defesa: number
    dadosExtras: string
    createdAt: Date
    updatedAt: Date
    _count: MonstroCountAggregateOutputType | null
    _avg: MonstroAvgAggregateOutputType | null
    _sum: MonstroSumAggregateOutputType | null
    _min: MonstroMinAggregateOutputType | null
    _max: MonstroMaxAggregateOutputType | null
  }

  type GetMonstroGroupByPayload<T extends MonstroGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MonstroGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MonstroGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MonstroGroupByOutputType[P]>
            : GetScalarType<T[P], MonstroGroupByOutputType[P]>
        }
      >
    >


  export type MonstroSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nome?: boolean
    nd?: boolean
    tipo?: boolean
    forca?: boolean
    agilidade?: boolean
    intelecto?: boolean
    pvAtual?: boolean
    pvMax?: boolean
    defesa?: boolean
    dadosExtras?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["monstro"]>

  export type MonstroSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nome?: boolean
    nd?: boolean
    tipo?: boolean
    forca?: boolean
    agilidade?: boolean
    intelecto?: boolean
    pvAtual?: boolean
    pvMax?: boolean
    defesa?: boolean
    dadosExtras?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["monstro"]>

  export type MonstroSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nome?: boolean
    nd?: boolean
    tipo?: boolean
    forca?: boolean
    agilidade?: boolean
    intelecto?: boolean
    pvAtual?: boolean
    pvMax?: boolean
    defesa?: boolean
    dadosExtras?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["monstro"]>

  export type MonstroSelectScalar = {
    id?: boolean
    nome?: boolean
    nd?: boolean
    tipo?: boolean
    forca?: boolean
    agilidade?: boolean
    intelecto?: boolean
    pvAtual?: boolean
    pvMax?: boolean
    defesa?: boolean
    dadosExtras?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type MonstroOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nome" | "nd" | "tipo" | "forca" | "agilidade" | "intelecto" | "pvAtual" | "pvMax" | "defesa" | "dadosExtras" | "createdAt" | "updatedAt", ExtArgs["result"]["monstro"]>

  export type $MonstroPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Monstro"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      nome: string
      nd: string
      tipo: string
      forca: number
      agilidade: number
      intelecto: number
      pvAtual: number
      pvMax: number
      defesa: number
      dadosExtras: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["monstro"]>
    composites: {}
  }

  type MonstroGetPayload<S extends boolean | null | undefined | MonstroDefaultArgs> = $Result.GetResult<Prisma.$MonstroPayload, S>

  type MonstroCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MonstroFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MonstroCountAggregateInputType | true
    }

  export interface MonstroDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Monstro'], meta: { name: 'Monstro' } }
    /**
     * Find zero or one Monstro that matches the filter.
     * @param {MonstroFindUniqueArgs} args - Arguments to find a Monstro
     * @example
     * // Get one Monstro
     * const monstro = await prisma.monstro.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MonstroFindUniqueArgs>(args: SelectSubset<T, MonstroFindUniqueArgs<ExtArgs>>): Prisma__MonstroClient<$Result.GetResult<Prisma.$MonstroPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Monstro that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MonstroFindUniqueOrThrowArgs} args - Arguments to find a Monstro
     * @example
     * // Get one Monstro
     * const monstro = await prisma.monstro.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MonstroFindUniqueOrThrowArgs>(args: SelectSubset<T, MonstroFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MonstroClient<$Result.GetResult<Prisma.$MonstroPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Monstro that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MonstroFindFirstArgs} args - Arguments to find a Monstro
     * @example
     * // Get one Monstro
     * const monstro = await prisma.monstro.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MonstroFindFirstArgs>(args?: SelectSubset<T, MonstroFindFirstArgs<ExtArgs>>): Prisma__MonstroClient<$Result.GetResult<Prisma.$MonstroPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Monstro that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MonstroFindFirstOrThrowArgs} args - Arguments to find a Monstro
     * @example
     * // Get one Monstro
     * const monstro = await prisma.monstro.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MonstroFindFirstOrThrowArgs>(args?: SelectSubset<T, MonstroFindFirstOrThrowArgs<ExtArgs>>): Prisma__MonstroClient<$Result.GetResult<Prisma.$MonstroPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Monstros that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MonstroFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Monstros
     * const monstros = await prisma.monstro.findMany()
     * 
     * // Get first 10 Monstros
     * const monstros = await prisma.monstro.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const monstroWithIdOnly = await prisma.monstro.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MonstroFindManyArgs>(args?: SelectSubset<T, MonstroFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MonstroPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Monstro.
     * @param {MonstroCreateArgs} args - Arguments to create a Monstro.
     * @example
     * // Create one Monstro
     * const Monstro = await prisma.monstro.create({
     *   data: {
     *     // ... data to create a Monstro
     *   }
     * })
     * 
     */
    create<T extends MonstroCreateArgs>(args: SelectSubset<T, MonstroCreateArgs<ExtArgs>>): Prisma__MonstroClient<$Result.GetResult<Prisma.$MonstroPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Monstros.
     * @param {MonstroCreateManyArgs} args - Arguments to create many Monstros.
     * @example
     * // Create many Monstros
     * const monstro = await prisma.monstro.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MonstroCreateManyArgs>(args?: SelectSubset<T, MonstroCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Monstros and returns the data saved in the database.
     * @param {MonstroCreateManyAndReturnArgs} args - Arguments to create many Monstros.
     * @example
     * // Create many Monstros
     * const monstro = await prisma.monstro.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Monstros and only return the `id`
     * const monstroWithIdOnly = await prisma.monstro.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MonstroCreateManyAndReturnArgs>(args?: SelectSubset<T, MonstroCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MonstroPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Monstro.
     * @param {MonstroDeleteArgs} args - Arguments to delete one Monstro.
     * @example
     * // Delete one Monstro
     * const Monstro = await prisma.monstro.delete({
     *   where: {
     *     // ... filter to delete one Monstro
     *   }
     * })
     * 
     */
    delete<T extends MonstroDeleteArgs>(args: SelectSubset<T, MonstroDeleteArgs<ExtArgs>>): Prisma__MonstroClient<$Result.GetResult<Prisma.$MonstroPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Monstro.
     * @param {MonstroUpdateArgs} args - Arguments to update one Monstro.
     * @example
     * // Update one Monstro
     * const monstro = await prisma.monstro.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MonstroUpdateArgs>(args: SelectSubset<T, MonstroUpdateArgs<ExtArgs>>): Prisma__MonstroClient<$Result.GetResult<Prisma.$MonstroPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Monstros.
     * @param {MonstroDeleteManyArgs} args - Arguments to filter Monstros to delete.
     * @example
     * // Delete a few Monstros
     * const { count } = await prisma.monstro.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MonstroDeleteManyArgs>(args?: SelectSubset<T, MonstroDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Monstros.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MonstroUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Monstros
     * const monstro = await prisma.monstro.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MonstroUpdateManyArgs>(args: SelectSubset<T, MonstroUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Monstros and returns the data updated in the database.
     * @param {MonstroUpdateManyAndReturnArgs} args - Arguments to update many Monstros.
     * @example
     * // Update many Monstros
     * const monstro = await prisma.monstro.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Monstros and only return the `id`
     * const monstroWithIdOnly = await prisma.monstro.updateManyAndReturn({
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
    updateManyAndReturn<T extends MonstroUpdateManyAndReturnArgs>(args: SelectSubset<T, MonstroUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MonstroPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Monstro.
     * @param {MonstroUpsertArgs} args - Arguments to update or create a Monstro.
     * @example
     * // Update or create a Monstro
     * const monstro = await prisma.monstro.upsert({
     *   create: {
     *     // ... data to create a Monstro
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Monstro we want to update
     *   }
     * })
     */
    upsert<T extends MonstroUpsertArgs>(args: SelectSubset<T, MonstroUpsertArgs<ExtArgs>>): Prisma__MonstroClient<$Result.GetResult<Prisma.$MonstroPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Monstros.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MonstroCountArgs} args - Arguments to filter Monstros to count.
     * @example
     * // Count the number of Monstros
     * const count = await prisma.monstro.count({
     *   where: {
     *     // ... the filter for the Monstros we want to count
     *   }
     * })
    **/
    count<T extends MonstroCountArgs>(
      args?: Subset<T, MonstroCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MonstroCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Monstro.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MonstroAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends MonstroAggregateArgs>(args: Subset<T, MonstroAggregateArgs>): Prisma.PrismaPromise<GetMonstroAggregateType<T>>

    /**
     * Group by Monstro.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MonstroGroupByArgs} args - Group by arguments.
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
      T extends MonstroGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MonstroGroupByArgs['orderBy'] }
        : { orderBy?: MonstroGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, MonstroGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMonstroGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Monstro model
   */
  readonly fields: MonstroFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Monstro.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MonstroClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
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
   * Fields of the Monstro model
   */
  interface MonstroFieldRefs {
    readonly id: FieldRef<"Monstro", 'String'>
    readonly nome: FieldRef<"Monstro", 'String'>
    readonly nd: FieldRef<"Monstro", 'String'>
    readonly tipo: FieldRef<"Monstro", 'String'>
    readonly forca: FieldRef<"Monstro", 'Int'>
    readonly agilidade: FieldRef<"Monstro", 'Int'>
    readonly intelecto: FieldRef<"Monstro", 'Int'>
    readonly pvAtual: FieldRef<"Monstro", 'Int'>
    readonly pvMax: FieldRef<"Monstro", 'Int'>
    readonly defesa: FieldRef<"Monstro", 'Int'>
    readonly dadosExtras: FieldRef<"Monstro", 'String'>
    readonly createdAt: FieldRef<"Monstro", 'DateTime'>
    readonly updatedAt: FieldRef<"Monstro", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Monstro findUnique
   */
  export type MonstroFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Monstro
     */
    select?: MonstroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Monstro
     */
    omit?: MonstroOmit<ExtArgs> | null
    /**
     * Filter, which Monstro to fetch.
     */
    where: MonstroWhereUniqueInput
  }

  /**
   * Monstro findUniqueOrThrow
   */
  export type MonstroFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Monstro
     */
    select?: MonstroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Monstro
     */
    omit?: MonstroOmit<ExtArgs> | null
    /**
     * Filter, which Monstro to fetch.
     */
    where: MonstroWhereUniqueInput
  }

  /**
   * Monstro findFirst
   */
  export type MonstroFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Monstro
     */
    select?: MonstroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Monstro
     */
    omit?: MonstroOmit<ExtArgs> | null
    /**
     * Filter, which Monstro to fetch.
     */
    where?: MonstroWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Monstros to fetch.
     */
    orderBy?: MonstroOrderByWithRelationInput | MonstroOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Monstros.
     */
    cursor?: MonstroWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Monstros from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Monstros.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Monstros.
     */
    distinct?: MonstroScalarFieldEnum | MonstroScalarFieldEnum[]
  }

  /**
   * Monstro findFirstOrThrow
   */
  export type MonstroFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Monstro
     */
    select?: MonstroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Monstro
     */
    omit?: MonstroOmit<ExtArgs> | null
    /**
     * Filter, which Monstro to fetch.
     */
    where?: MonstroWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Monstros to fetch.
     */
    orderBy?: MonstroOrderByWithRelationInput | MonstroOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Monstros.
     */
    cursor?: MonstroWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Monstros from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Monstros.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Monstros.
     */
    distinct?: MonstroScalarFieldEnum | MonstroScalarFieldEnum[]
  }

  /**
   * Monstro findMany
   */
  export type MonstroFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Monstro
     */
    select?: MonstroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Monstro
     */
    omit?: MonstroOmit<ExtArgs> | null
    /**
     * Filter, which Monstros to fetch.
     */
    where?: MonstroWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Monstros to fetch.
     */
    orderBy?: MonstroOrderByWithRelationInput | MonstroOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Monstros.
     */
    cursor?: MonstroWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Monstros from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Monstros.
     */
    skip?: number
    distinct?: MonstroScalarFieldEnum | MonstroScalarFieldEnum[]
  }

  /**
   * Monstro create
   */
  export type MonstroCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Monstro
     */
    select?: MonstroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Monstro
     */
    omit?: MonstroOmit<ExtArgs> | null
    /**
     * The data needed to create a Monstro.
     */
    data: XOR<MonstroCreateInput, MonstroUncheckedCreateInput>
  }

  /**
   * Monstro createMany
   */
  export type MonstroCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Monstros.
     */
    data: MonstroCreateManyInput | MonstroCreateManyInput[]
  }

  /**
   * Monstro createManyAndReturn
   */
  export type MonstroCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Monstro
     */
    select?: MonstroSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Monstro
     */
    omit?: MonstroOmit<ExtArgs> | null
    /**
     * The data used to create many Monstros.
     */
    data: MonstroCreateManyInput | MonstroCreateManyInput[]
  }

  /**
   * Monstro update
   */
  export type MonstroUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Monstro
     */
    select?: MonstroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Monstro
     */
    omit?: MonstroOmit<ExtArgs> | null
    /**
     * The data needed to update a Monstro.
     */
    data: XOR<MonstroUpdateInput, MonstroUncheckedUpdateInput>
    /**
     * Choose, which Monstro to update.
     */
    where: MonstroWhereUniqueInput
  }

  /**
   * Monstro updateMany
   */
  export type MonstroUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Monstros.
     */
    data: XOR<MonstroUpdateManyMutationInput, MonstroUncheckedUpdateManyInput>
    /**
     * Filter which Monstros to update
     */
    where?: MonstroWhereInput
    /**
     * Limit how many Monstros to update.
     */
    limit?: number
  }

  /**
   * Monstro updateManyAndReturn
   */
  export type MonstroUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Monstro
     */
    select?: MonstroSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Monstro
     */
    omit?: MonstroOmit<ExtArgs> | null
    /**
     * The data used to update Monstros.
     */
    data: XOR<MonstroUpdateManyMutationInput, MonstroUncheckedUpdateManyInput>
    /**
     * Filter which Monstros to update
     */
    where?: MonstroWhereInput
    /**
     * Limit how many Monstros to update.
     */
    limit?: number
  }

  /**
   * Monstro upsert
   */
  export type MonstroUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Monstro
     */
    select?: MonstroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Monstro
     */
    omit?: MonstroOmit<ExtArgs> | null
    /**
     * The filter to search for the Monstro to update in case it exists.
     */
    where: MonstroWhereUniqueInput
    /**
     * In case the Monstro found by the `where` argument doesn't exist, create a new Monstro with this data.
     */
    create: XOR<MonstroCreateInput, MonstroUncheckedCreateInput>
    /**
     * In case the Monstro was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MonstroUpdateInput, MonstroUncheckedUpdateInput>
  }

  /**
   * Monstro delete
   */
  export type MonstroDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Monstro
     */
    select?: MonstroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Monstro
     */
    omit?: MonstroOmit<ExtArgs> | null
    /**
     * Filter which Monstro to delete.
     */
    where: MonstroWhereUniqueInput
  }

  /**
   * Monstro deleteMany
   */
  export type MonstroDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Monstros to delete
     */
    where?: MonstroWhereInput
    /**
     * Limit how many Monstros to delete.
     */
    limit?: number
  }

  /**
   * Monstro without action
   */
  export type MonstroDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Monstro
     */
    select?: MonstroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Monstro
     */
    omit?: MonstroOmit<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const PersonagemScalarFieldEnum: {
    id: 'id',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    nome: 'nome',
    origem: 'origem',
    classe: 'classe',
    forca: 'forca',
    agilidade: 'agilidade',
    intelecto: 'intelecto',
    pvAtual: 'pvAtual',
    pvMax: 'pvMax',
    manaAtual: 'manaAtual',
    manaMax: 'manaMax',
    peAtual: 'peAtual',
    peMax: 'peMax',
    defesa: 'defesa',
    protecao: 'protecao',
    esquiva: 'esquiva',
    dadosExtras: 'dadosExtras'
  };

  export type PersonagemScalarFieldEnum = (typeof PersonagemScalarFieldEnum)[keyof typeof PersonagemScalarFieldEnum]


  export const EfeitoScalarFieldEnum: {
    id: 'id',
    nome: 'nome',
    key: 'key',
    descricao: 'descricao',
    regra: 'regra',
    multiplicador: 'multiplicador',
    unidade: 'unidade',
    maxPM: 'maxPM',
    custoFixo: 'custoFixo',
    createdAt: 'createdAt'
  };

  export type EfeitoScalarFieldEnum = (typeof EfeitoScalarFieldEnum)[keyof typeof EfeitoScalarFieldEnum]


  export const TalentoScalarFieldEnum: {
    id: 'id',
    nome: 'nome',
    descricao: 'descricao',
    createdAt: 'createdAt'
  };

  export type TalentoScalarFieldEnum = (typeof TalentoScalarFieldEnum)[keyof typeof TalentoScalarFieldEnum]


  export const ItemScalarFieldEnum: {
    id: 'id',
    nome: 'nome',
    descricao: 'descricao',
    peso: 'peso',
    valor: 'valor',
    createdAt: 'createdAt'
  };

  export type ItemScalarFieldEnum = (typeof ItemScalarFieldEnum)[keyof typeof ItemScalarFieldEnum]


  export const MonstroScalarFieldEnum: {
    id: 'id',
    nome: 'nome',
    nd: 'nd',
    tipo: 'tipo',
    forca: 'forca',
    agilidade: 'agilidade',
    intelecto: 'intelecto',
    pvAtual: 'pvAtual',
    pvMax: 'pvMax',
    defesa: 'defesa',
    dadosExtras: 'dadosExtras',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type MonstroScalarFieldEnum = (typeof MonstroScalarFieldEnum)[keyof typeof MonstroScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    
  /**
   * Deep Input Types
   */


  export type PersonagemWhereInput = {
    AND?: PersonagemWhereInput | PersonagemWhereInput[]
    OR?: PersonagemWhereInput[]
    NOT?: PersonagemWhereInput | PersonagemWhereInput[]
    id?: StringFilter<"Personagem"> | string
    createdAt?: DateTimeFilter<"Personagem"> | Date | string
    updatedAt?: DateTimeFilter<"Personagem"> | Date | string
    nome?: StringFilter<"Personagem"> | string
    origem?: StringFilter<"Personagem"> | string
    classe?: StringFilter<"Personagem"> | string
    forca?: IntFilter<"Personagem"> | number
    agilidade?: IntFilter<"Personagem"> | number
    intelecto?: IntFilter<"Personagem"> | number
    pvAtual?: IntFilter<"Personagem"> | number
    pvMax?: IntFilter<"Personagem"> | number
    manaAtual?: IntFilter<"Personagem"> | number
    manaMax?: IntFilter<"Personagem"> | number
    peAtual?: IntFilter<"Personagem"> | number
    peMax?: IntFilter<"Personagem"> | number
    defesa?: IntFilter<"Personagem"> | number
    protecao?: IntFilter<"Personagem"> | number
    esquiva?: IntFilter<"Personagem"> | number
    dadosExtras?: StringFilter<"Personagem"> | string
  }

  export type PersonagemOrderByWithRelationInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    nome?: SortOrder
    origem?: SortOrder
    classe?: SortOrder
    forca?: SortOrder
    agilidade?: SortOrder
    intelecto?: SortOrder
    pvAtual?: SortOrder
    pvMax?: SortOrder
    manaAtual?: SortOrder
    manaMax?: SortOrder
    peAtual?: SortOrder
    peMax?: SortOrder
    defesa?: SortOrder
    protecao?: SortOrder
    esquiva?: SortOrder
    dadosExtras?: SortOrder
  }

  export type PersonagemWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: PersonagemWhereInput | PersonagemWhereInput[]
    OR?: PersonagemWhereInput[]
    NOT?: PersonagemWhereInput | PersonagemWhereInput[]
    createdAt?: DateTimeFilter<"Personagem"> | Date | string
    updatedAt?: DateTimeFilter<"Personagem"> | Date | string
    nome?: StringFilter<"Personagem"> | string
    origem?: StringFilter<"Personagem"> | string
    classe?: StringFilter<"Personagem"> | string
    forca?: IntFilter<"Personagem"> | number
    agilidade?: IntFilter<"Personagem"> | number
    intelecto?: IntFilter<"Personagem"> | number
    pvAtual?: IntFilter<"Personagem"> | number
    pvMax?: IntFilter<"Personagem"> | number
    manaAtual?: IntFilter<"Personagem"> | number
    manaMax?: IntFilter<"Personagem"> | number
    peAtual?: IntFilter<"Personagem"> | number
    peMax?: IntFilter<"Personagem"> | number
    defesa?: IntFilter<"Personagem"> | number
    protecao?: IntFilter<"Personagem"> | number
    esquiva?: IntFilter<"Personagem"> | number
    dadosExtras?: StringFilter<"Personagem"> | string
  }, "id">

  export type PersonagemOrderByWithAggregationInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    nome?: SortOrder
    origem?: SortOrder
    classe?: SortOrder
    forca?: SortOrder
    agilidade?: SortOrder
    intelecto?: SortOrder
    pvAtual?: SortOrder
    pvMax?: SortOrder
    manaAtual?: SortOrder
    manaMax?: SortOrder
    peAtual?: SortOrder
    peMax?: SortOrder
    defesa?: SortOrder
    protecao?: SortOrder
    esquiva?: SortOrder
    dadosExtras?: SortOrder
    _count?: PersonagemCountOrderByAggregateInput
    _avg?: PersonagemAvgOrderByAggregateInput
    _max?: PersonagemMaxOrderByAggregateInput
    _min?: PersonagemMinOrderByAggregateInput
    _sum?: PersonagemSumOrderByAggregateInput
  }

  export type PersonagemScalarWhereWithAggregatesInput = {
    AND?: PersonagemScalarWhereWithAggregatesInput | PersonagemScalarWhereWithAggregatesInput[]
    OR?: PersonagemScalarWhereWithAggregatesInput[]
    NOT?: PersonagemScalarWhereWithAggregatesInput | PersonagemScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Personagem"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Personagem"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Personagem"> | Date | string
    nome?: StringWithAggregatesFilter<"Personagem"> | string
    origem?: StringWithAggregatesFilter<"Personagem"> | string
    classe?: StringWithAggregatesFilter<"Personagem"> | string
    forca?: IntWithAggregatesFilter<"Personagem"> | number
    agilidade?: IntWithAggregatesFilter<"Personagem"> | number
    intelecto?: IntWithAggregatesFilter<"Personagem"> | number
    pvAtual?: IntWithAggregatesFilter<"Personagem"> | number
    pvMax?: IntWithAggregatesFilter<"Personagem"> | number
    manaAtual?: IntWithAggregatesFilter<"Personagem"> | number
    manaMax?: IntWithAggregatesFilter<"Personagem"> | number
    peAtual?: IntWithAggregatesFilter<"Personagem"> | number
    peMax?: IntWithAggregatesFilter<"Personagem"> | number
    defesa?: IntWithAggregatesFilter<"Personagem"> | number
    protecao?: IntWithAggregatesFilter<"Personagem"> | number
    esquiva?: IntWithAggregatesFilter<"Personagem"> | number
    dadosExtras?: StringWithAggregatesFilter<"Personagem"> | string
  }

  export type EfeitoWhereInput = {
    AND?: EfeitoWhereInput | EfeitoWhereInput[]
    OR?: EfeitoWhereInput[]
    NOT?: EfeitoWhereInput | EfeitoWhereInput[]
    id?: StringFilter<"Efeito"> | string
    nome?: StringFilter<"Efeito"> | string
    key?: StringFilter<"Efeito"> | string
    descricao?: StringFilter<"Efeito"> | string
    regra?: StringFilter<"Efeito"> | string
    multiplicador?: FloatFilter<"Efeito"> | number
    unidade?: StringFilter<"Efeito"> | string
    maxPM?: IntFilter<"Efeito"> | number
    custoFixo?: IntFilter<"Efeito"> | number
    createdAt?: DateTimeFilter<"Efeito"> | Date | string
  }

  export type EfeitoOrderByWithRelationInput = {
    id?: SortOrder
    nome?: SortOrder
    key?: SortOrder
    descricao?: SortOrder
    regra?: SortOrder
    multiplicador?: SortOrder
    unidade?: SortOrder
    maxPM?: SortOrder
    custoFixo?: SortOrder
    createdAt?: SortOrder
  }

  export type EfeitoWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    key?: string
    AND?: EfeitoWhereInput | EfeitoWhereInput[]
    OR?: EfeitoWhereInput[]
    NOT?: EfeitoWhereInput | EfeitoWhereInput[]
    nome?: StringFilter<"Efeito"> | string
    descricao?: StringFilter<"Efeito"> | string
    regra?: StringFilter<"Efeito"> | string
    multiplicador?: FloatFilter<"Efeito"> | number
    unidade?: StringFilter<"Efeito"> | string
    maxPM?: IntFilter<"Efeito"> | number
    custoFixo?: IntFilter<"Efeito"> | number
    createdAt?: DateTimeFilter<"Efeito"> | Date | string
  }, "id" | "key">

  export type EfeitoOrderByWithAggregationInput = {
    id?: SortOrder
    nome?: SortOrder
    key?: SortOrder
    descricao?: SortOrder
    regra?: SortOrder
    multiplicador?: SortOrder
    unidade?: SortOrder
    maxPM?: SortOrder
    custoFixo?: SortOrder
    createdAt?: SortOrder
    _count?: EfeitoCountOrderByAggregateInput
    _avg?: EfeitoAvgOrderByAggregateInput
    _max?: EfeitoMaxOrderByAggregateInput
    _min?: EfeitoMinOrderByAggregateInput
    _sum?: EfeitoSumOrderByAggregateInput
  }

  export type EfeitoScalarWhereWithAggregatesInput = {
    AND?: EfeitoScalarWhereWithAggregatesInput | EfeitoScalarWhereWithAggregatesInput[]
    OR?: EfeitoScalarWhereWithAggregatesInput[]
    NOT?: EfeitoScalarWhereWithAggregatesInput | EfeitoScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Efeito"> | string
    nome?: StringWithAggregatesFilter<"Efeito"> | string
    key?: StringWithAggregatesFilter<"Efeito"> | string
    descricao?: StringWithAggregatesFilter<"Efeito"> | string
    regra?: StringWithAggregatesFilter<"Efeito"> | string
    multiplicador?: FloatWithAggregatesFilter<"Efeito"> | number
    unidade?: StringWithAggregatesFilter<"Efeito"> | string
    maxPM?: IntWithAggregatesFilter<"Efeito"> | number
    custoFixo?: IntWithAggregatesFilter<"Efeito"> | number
    createdAt?: DateTimeWithAggregatesFilter<"Efeito"> | Date | string
  }

  export type TalentoWhereInput = {
    AND?: TalentoWhereInput | TalentoWhereInput[]
    OR?: TalentoWhereInput[]
    NOT?: TalentoWhereInput | TalentoWhereInput[]
    id?: StringFilter<"Talento"> | string
    nome?: StringFilter<"Talento"> | string
    descricao?: StringFilter<"Talento"> | string
    createdAt?: DateTimeFilter<"Talento"> | Date | string
  }

  export type TalentoOrderByWithRelationInput = {
    id?: SortOrder
    nome?: SortOrder
    descricao?: SortOrder
    createdAt?: SortOrder
  }

  export type TalentoWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: TalentoWhereInput | TalentoWhereInput[]
    OR?: TalentoWhereInput[]
    NOT?: TalentoWhereInput | TalentoWhereInput[]
    nome?: StringFilter<"Talento"> | string
    descricao?: StringFilter<"Talento"> | string
    createdAt?: DateTimeFilter<"Talento"> | Date | string
  }, "id">

  export type TalentoOrderByWithAggregationInput = {
    id?: SortOrder
    nome?: SortOrder
    descricao?: SortOrder
    createdAt?: SortOrder
    _count?: TalentoCountOrderByAggregateInput
    _max?: TalentoMaxOrderByAggregateInput
    _min?: TalentoMinOrderByAggregateInput
  }

  export type TalentoScalarWhereWithAggregatesInput = {
    AND?: TalentoScalarWhereWithAggregatesInput | TalentoScalarWhereWithAggregatesInput[]
    OR?: TalentoScalarWhereWithAggregatesInput[]
    NOT?: TalentoScalarWhereWithAggregatesInput | TalentoScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Talento"> | string
    nome?: StringWithAggregatesFilter<"Talento"> | string
    descricao?: StringWithAggregatesFilter<"Talento"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Talento"> | Date | string
  }

  export type ItemWhereInput = {
    AND?: ItemWhereInput | ItemWhereInput[]
    OR?: ItemWhereInput[]
    NOT?: ItemWhereInput | ItemWhereInput[]
    id?: StringFilter<"Item"> | string
    nome?: StringFilter<"Item"> | string
    descricao?: StringFilter<"Item"> | string
    peso?: FloatFilter<"Item"> | number
    valor?: StringFilter<"Item"> | string
    createdAt?: DateTimeFilter<"Item"> | Date | string
  }

  export type ItemOrderByWithRelationInput = {
    id?: SortOrder
    nome?: SortOrder
    descricao?: SortOrder
    peso?: SortOrder
    valor?: SortOrder
    createdAt?: SortOrder
  }

  export type ItemWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ItemWhereInput | ItemWhereInput[]
    OR?: ItemWhereInput[]
    NOT?: ItemWhereInput | ItemWhereInput[]
    nome?: StringFilter<"Item"> | string
    descricao?: StringFilter<"Item"> | string
    peso?: FloatFilter<"Item"> | number
    valor?: StringFilter<"Item"> | string
    createdAt?: DateTimeFilter<"Item"> | Date | string
  }, "id">

  export type ItemOrderByWithAggregationInput = {
    id?: SortOrder
    nome?: SortOrder
    descricao?: SortOrder
    peso?: SortOrder
    valor?: SortOrder
    createdAt?: SortOrder
    _count?: ItemCountOrderByAggregateInput
    _avg?: ItemAvgOrderByAggregateInput
    _max?: ItemMaxOrderByAggregateInput
    _min?: ItemMinOrderByAggregateInput
    _sum?: ItemSumOrderByAggregateInput
  }

  export type ItemScalarWhereWithAggregatesInput = {
    AND?: ItemScalarWhereWithAggregatesInput | ItemScalarWhereWithAggregatesInput[]
    OR?: ItemScalarWhereWithAggregatesInput[]
    NOT?: ItemScalarWhereWithAggregatesInput | ItemScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Item"> | string
    nome?: StringWithAggregatesFilter<"Item"> | string
    descricao?: StringWithAggregatesFilter<"Item"> | string
    peso?: FloatWithAggregatesFilter<"Item"> | number
    valor?: StringWithAggregatesFilter<"Item"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Item"> | Date | string
  }

  export type MonstroWhereInput = {
    AND?: MonstroWhereInput | MonstroWhereInput[]
    OR?: MonstroWhereInput[]
    NOT?: MonstroWhereInput | MonstroWhereInput[]
    id?: StringFilter<"Monstro"> | string
    nome?: StringFilter<"Monstro"> | string
    nd?: StringFilter<"Monstro"> | string
    tipo?: StringFilter<"Monstro"> | string
    forca?: IntFilter<"Monstro"> | number
    agilidade?: IntFilter<"Monstro"> | number
    intelecto?: IntFilter<"Monstro"> | number
    pvAtual?: IntFilter<"Monstro"> | number
    pvMax?: IntFilter<"Monstro"> | number
    defesa?: IntFilter<"Monstro"> | number
    dadosExtras?: StringFilter<"Monstro"> | string
    createdAt?: DateTimeFilter<"Monstro"> | Date | string
    updatedAt?: DateTimeFilter<"Monstro"> | Date | string
  }

  export type MonstroOrderByWithRelationInput = {
    id?: SortOrder
    nome?: SortOrder
    nd?: SortOrder
    tipo?: SortOrder
    forca?: SortOrder
    agilidade?: SortOrder
    intelecto?: SortOrder
    pvAtual?: SortOrder
    pvMax?: SortOrder
    defesa?: SortOrder
    dadosExtras?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MonstroWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: MonstroWhereInput | MonstroWhereInput[]
    OR?: MonstroWhereInput[]
    NOT?: MonstroWhereInput | MonstroWhereInput[]
    nome?: StringFilter<"Monstro"> | string
    nd?: StringFilter<"Monstro"> | string
    tipo?: StringFilter<"Monstro"> | string
    forca?: IntFilter<"Monstro"> | number
    agilidade?: IntFilter<"Monstro"> | number
    intelecto?: IntFilter<"Monstro"> | number
    pvAtual?: IntFilter<"Monstro"> | number
    pvMax?: IntFilter<"Monstro"> | number
    defesa?: IntFilter<"Monstro"> | number
    dadosExtras?: StringFilter<"Monstro"> | string
    createdAt?: DateTimeFilter<"Monstro"> | Date | string
    updatedAt?: DateTimeFilter<"Monstro"> | Date | string
  }, "id">

  export type MonstroOrderByWithAggregationInput = {
    id?: SortOrder
    nome?: SortOrder
    nd?: SortOrder
    tipo?: SortOrder
    forca?: SortOrder
    agilidade?: SortOrder
    intelecto?: SortOrder
    pvAtual?: SortOrder
    pvMax?: SortOrder
    defesa?: SortOrder
    dadosExtras?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: MonstroCountOrderByAggregateInput
    _avg?: MonstroAvgOrderByAggregateInput
    _max?: MonstroMaxOrderByAggregateInput
    _min?: MonstroMinOrderByAggregateInput
    _sum?: MonstroSumOrderByAggregateInput
  }

  export type MonstroScalarWhereWithAggregatesInput = {
    AND?: MonstroScalarWhereWithAggregatesInput | MonstroScalarWhereWithAggregatesInput[]
    OR?: MonstroScalarWhereWithAggregatesInput[]
    NOT?: MonstroScalarWhereWithAggregatesInput | MonstroScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Monstro"> | string
    nome?: StringWithAggregatesFilter<"Monstro"> | string
    nd?: StringWithAggregatesFilter<"Monstro"> | string
    tipo?: StringWithAggregatesFilter<"Monstro"> | string
    forca?: IntWithAggregatesFilter<"Monstro"> | number
    agilidade?: IntWithAggregatesFilter<"Monstro"> | number
    intelecto?: IntWithAggregatesFilter<"Monstro"> | number
    pvAtual?: IntWithAggregatesFilter<"Monstro"> | number
    pvMax?: IntWithAggregatesFilter<"Monstro"> | number
    defesa?: IntWithAggregatesFilter<"Monstro"> | number
    dadosExtras?: StringWithAggregatesFilter<"Monstro"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Monstro"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Monstro"> | Date | string
  }

  export type PersonagemCreateInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    nome: string
    origem?: string
    classe?: string
    forca?: number
    agilidade?: number
    intelecto?: number
    pvAtual?: number
    pvMax?: number
    manaAtual?: number
    manaMax?: number
    peAtual?: number
    peMax?: number
    defesa?: number
    protecao?: number
    esquiva?: number
    dadosExtras?: string
  }

  export type PersonagemUncheckedCreateInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    nome: string
    origem?: string
    classe?: string
    forca?: number
    agilidade?: number
    intelecto?: number
    pvAtual?: number
    pvMax?: number
    manaAtual?: number
    manaMax?: number
    peAtual?: number
    peMax?: number
    defesa?: number
    protecao?: number
    esquiva?: number
    dadosExtras?: string
  }

  export type PersonagemUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    nome?: StringFieldUpdateOperationsInput | string
    origem?: StringFieldUpdateOperationsInput | string
    classe?: StringFieldUpdateOperationsInput | string
    forca?: IntFieldUpdateOperationsInput | number
    agilidade?: IntFieldUpdateOperationsInput | number
    intelecto?: IntFieldUpdateOperationsInput | number
    pvAtual?: IntFieldUpdateOperationsInput | number
    pvMax?: IntFieldUpdateOperationsInput | number
    manaAtual?: IntFieldUpdateOperationsInput | number
    manaMax?: IntFieldUpdateOperationsInput | number
    peAtual?: IntFieldUpdateOperationsInput | number
    peMax?: IntFieldUpdateOperationsInput | number
    defesa?: IntFieldUpdateOperationsInput | number
    protecao?: IntFieldUpdateOperationsInput | number
    esquiva?: IntFieldUpdateOperationsInput | number
    dadosExtras?: StringFieldUpdateOperationsInput | string
  }

  export type PersonagemUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    nome?: StringFieldUpdateOperationsInput | string
    origem?: StringFieldUpdateOperationsInput | string
    classe?: StringFieldUpdateOperationsInput | string
    forca?: IntFieldUpdateOperationsInput | number
    agilidade?: IntFieldUpdateOperationsInput | number
    intelecto?: IntFieldUpdateOperationsInput | number
    pvAtual?: IntFieldUpdateOperationsInput | number
    pvMax?: IntFieldUpdateOperationsInput | number
    manaAtual?: IntFieldUpdateOperationsInput | number
    manaMax?: IntFieldUpdateOperationsInput | number
    peAtual?: IntFieldUpdateOperationsInput | number
    peMax?: IntFieldUpdateOperationsInput | number
    defesa?: IntFieldUpdateOperationsInput | number
    protecao?: IntFieldUpdateOperationsInput | number
    esquiva?: IntFieldUpdateOperationsInput | number
    dadosExtras?: StringFieldUpdateOperationsInput | string
  }

  export type PersonagemCreateManyInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    nome: string
    origem?: string
    classe?: string
    forca?: number
    agilidade?: number
    intelecto?: number
    pvAtual?: number
    pvMax?: number
    manaAtual?: number
    manaMax?: number
    peAtual?: number
    peMax?: number
    defesa?: number
    protecao?: number
    esquiva?: number
    dadosExtras?: string
  }

  export type PersonagemUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    nome?: StringFieldUpdateOperationsInput | string
    origem?: StringFieldUpdateOperationsInput | string
    classe?: StringFieldUpdateOperationsInput | string
    forca?: IntFieldUpdateOperationsInput | number
    agilidade?: IntFieldUpdateOperationsInput | number
    intelecto?: IntFieldUpdateOperationsInput | number
    pvAtual?: IntFieldUpdateOperationsInput | number
    pvMax?: IntFieldUpdateOperationsInput | number
    manaAtual?: IntFieldUpdateOperationsInput | number
    manaMax?: IntFieldUpdateOperationsInput | number
    peAtual?: IntFieldUpdateOperationsInput | number
    peMax?: IntFieldUpdateOperationsInput | number
    defesa?: IntFieldUpdateOperationsInput | number
    protecao?: IntFieldUpdateOperationsInput | number
    esquiva?: IntFieldUpdateOperationsInput | number
    dadosExtras?: StringFieldUpdateOperationsInput | string
  }

  export type PersonagemUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    nome?: StringFieldUpdateOperationsInput | string
    origem?: StringFieldUpdateOperationsInput | string
    classe?: StringFieldUpdateOperationsInput | string
    forca?: IntFieldUpdateOperationsInput | number
    agilidade?: IntFieldUpdateOperationsInput | number
    intelecto?: IntFieldUpdateOperationsInput | number
    pvAtual?: IntFieldUpdateOperationsInput | number
    pvMax?: IntFieldUpdateOperationsInput | number
    manaAtual?: IntFieldUpdateOperationsInput | number
    manaMax?: IntFieldUpdateOperationsInput | number
    peAtual?: IntFieldUpdateOperationsInput | number
    peMax?: IntFieldUpdateOperationsInput | number
    defesa?: IntFieldUpdateOperationsInput | number
    protecao?: IntFieldUpdateOperationsInput | number
    esquiva?: IntFieldUpdateOperationsInput | number
    dadosExtras?: StringFieldUpdateOperationsInput | string
  }

  export type EfeitoCreateInput = {
    id?: string
    nome: string
    key: string
    descricao: string
    regra: string
    multiplicador?: number
    unidade?: string
    maxPM?: number
    custoFixo?: number
    createdAt?: Date | string
  }

  export type EfeitoUncheckedCreateInput = {
    id?: string
    nome: string
    key: string
    descricao: string
    regra: string
    multiplicador?: number
    unidade?: string
    maxPM?: number
    custoFixo?: number
    createdAt?: Date | string
  }

  export type EfeitoUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nome?: StringFieldUpdateOperationsInput | string
    key?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    regra?: StringFieldUpdateOperationsInput | string
    multiplicador?: FloatFieldUpdateOperationsInput | number
    unidade?: StringFieldUpdateOperationsInput | string
    maxPM?: IntFieldUpdateOperationsInput | number
    custoFixo?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EfeitoUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nome?: StringFieldUpdateOperationsInput | string
    key?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    regra?: StringFieldUpdateOperationsInput | string
    multiplicador?: FloatFieldUpdateOperationsInput | number
    unidade?: StringFieldUpdateOperationsInput | string
    maxPM?: IntFieldUpdateOperationsInput | number
    custoFixo?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EfeitoCreateManyInput = {
    id?: string
    nome: string
    key: string
    descricao: string
    regra: string
    multiplicador?: number
    unidade?: string
    maxPM?: number
    custoFixo?: number
    createdAt?: Date | string
  }

  export type EfeitoUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    nome?: StringFieldUpdateOperationsInput | string
    key?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    regra?: StringFieldUpdateOperationsInput | string
    multiplicador?: FloatFieldUpdateOperationsInput | number
    unidade?: StringFieldUpdateOperationsInput | string
    maxPM?: IntFieldUpdateOperationsInput | number
    custoFixo?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EfeitoUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    nome?: StringFieldUpdateOperationsInput | string
    key?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    regra?: StringFieldUpdateOperationsInput | string
    multiplicador?: FloatFieldUpdateOperationsInput | number
    unidade?: StringFieldUpdateOperationsInput | string
    maxPM?: IntFieldUpdateOperationsInput | number
    custoFixo?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TalentoCreateInput = {
    id?: string
    nome: string
    descricao: string
    createdAt?: Date | string
  }

  export type TalentoUncheckedCreateInput = {
    id?: string
    nome: string
    descricao: string
    createdAt?: Date | string
  }

  export type TalentoUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nome?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TalentoUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nome?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TalentoCreateManyInput = {
    id?: string
    nome: string
    descricao: string
    createdAt?: Date | string
  }

  export type TalentoUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    nome?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TalentoUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    nome?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ItemCreateInput = {
    id?: string
    nome: string
    descricao: string
    peso?: number
    valor: string
    createdAt?: Date | string
  }

  export type ItemUncheckedCreateInput = {
    id?: string
    nome: string
    descricao: string
    peso?: number
    valor: string
    createdAt?: Date | string
  }

  export type ItemUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nome?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    peso?: FloatFieldUpdateOperationsInput | number
    valor?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ItemUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nome?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    peso?: FloatFieldUpdateOperationsInput | number
    valor?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ItemCreateManyInput = {
    id?: string
    nome: string
    descricao: string
    peso?: number
    valor: string
    createdAt?: Date | string
  }

  export type ItemUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    nome?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    peso?: FloatFieldUpdateOperationsInput | number
    valor?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ItemUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    nome?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    peso?: FloatFieldUpdateOperationsInput | number
    valor?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MonstroCreateInput = {
    id?: string
    nome: string
    nd: string
    tipo: string
    forca?: number
    agilidade?: number
    intelecto?: number
    pvAtual?: number
    pvMax?: number
    defesa?: number
    dadosExtras?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MonstroUncheckedCreateInput = {
    id?: string
    nome: string
    nd: string
    tipo: string
    forca?: number
    agilidade?: number
    intelecto?: number
    pvAtual?: number
    pvMax?: number
    defesa?: number
    dadosExtras?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MonstroUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nome?: StringFieldUpdateOperationsInput | string
    nd?: StringFieldUpdateOperationsInput | string
    tipo?: StringFieldUpdateOperationsInput | string
    forca?: IntFieldUpdateOperationsInput | number
    agilidade?: IntFieldUpdateOperationsInput | number
    intelecto?: IntFieldUpdateOperationsInput | number
    pvAtual?: IntFieldUpdateOperationsInput | number
    pvMax?: IntFieldUpdateOperationsInput | number
    defesa?: IntFieldUpdateOperationsInput | number
    dadosExtras?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MonstroUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nome?: StringFieldUpdateOperationsInput | string
    nd?: StringFieldUpdateOperationsInput | string
    tipo?: StringFieldUpdateOperationsInput | string
    forca?: IntFieldUpdateOperationsInput | number
    agilidade?: IntFieldUpdateOperationsInput | number
    intelecto?: IntFieldUpdateOperationsInput | number
    pvAtual?: IntFieldUpdateOperationsInput | number
    pvMax?: IntFieldUpdateOperationsInput | number
    defesa?: IntFieldUpdateOperationsInput | number
    dadosExtras?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MonstroCreateManyInput = {
    id?: string
    nome: string
    nd: string
    tipo: string
    forca?: number
    agilidade?: number
    intelecto?: number
    pvAtual?: number
    pvMax?: number
    defesa?: number
    dadosExtras?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MonstroUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    nome?: StringFieldUpdateOperationsInput | string
    nd?: StringFieldUpdateOperationsInput | string
    tipo?: StringFieldUpdateOperationsInput | string
    forca?: IntFieldUpdateOperationsInput | number
    agilidade?: IntFieldUpdateOperationsInput | number
    intelecto?: IntFieldUpdateOperationsInput | number
    pvAtual?: IntFieldUpdateOperationsInput | number
    pvMax?: IntFieldUpdateOperationsInput | number
    defesa?: IntFieldUpdateOperationsInput | number
    dadosExtras?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MonstroUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    nome?: StringFieldUpdateOperationsInput | string
    nd?: StringFieldUpdateOperationsInput | string
    tipo?: StringFieldUpdateOperationsInput | string
    forca?: IntFieldUpdateOperationsInput | number
    agilidade?: IntFieldUpdateOperationsInput | number
    intelecto?: IntFieldUpdateOperationsInput | number
    pvAtual?: IntFieldUpdateOperationsInput | number
    pvMax?: IntFieldUpdateOperationsInput | number
    defesa?: IntFieldUpdateOperationsInput | number
    dadosExtras?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type PersonagemCountOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    nome?: SortOrder
    origem?: SortOrder
    classe?: SortOrder
    forca?: SortOrder
    agilidade?: SortOrder
    intelecto?: SortOrder
    pvAtual?: SortOrder
    pvMax?: SortOrder
    manaAtual?: SortOrder
    manaMax?: SortOrder
    peAtual?: SortOrder
    peMax?: SortOrder
    defesa?: SortOrder
    protecao?: SortOrder
    esquiva?: SortOrder
    dadosExtras?: SortOrder
  }

  export type PersonagemAvgOrderByAggregateInput = {
    forca?: SortOrder
    agilidade?: SortOrder
    intelecto?: SortOrder
    pvAtual?: SortOrder
    pvMax?: SortOrder
    manaAtual?: SortOrder
    manaMax?: SortOrder
    peAtual?: SortOrder
    peMax?: SortOrder
    defesa?: SortOrder
    protecao?: SortOrder
    esquiva?: SortOrder
  }

  export type PersonagemMaxOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    nome?: SortOrder
    origem?: SortOrder
    classe?: SortOrder
    forca?: SortOrder
    agilidade?: SortOrder
    intelecto?: SortOrder
    pvAtual?: SortOrder
    pvMax?: SortOrder
    manaAtual?: SortOrder
    manaMax?: SortOrder
    peAtual?: SortOrder
    peMax?: SortOrder
    defesa?: SortOrder
    protecao?: SortOrder
    esquiva?: SortOrder
    dadosExtras?: SortOrder
  }

  export type PersonagemMinOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    nome?: SortOrder
    origem?: SortOrder
    classe?: SortOrder
    forca?: SortOrder
    agilidade?: SortOrder
    intelecto?: SortOrder
    pvAtual?: SortOrder
    pvMax?: SortOrder
    manaAtual?: SortOrder
    manaMax?: SortOrder
    peAtual?: SortOrder
    peMax?: SortOrder
    defesa?: SortOrder
    protecao?: SortOrder
    esquiva?: SortOrder
    dadosExtras?: SortOrder
  }

  export type PersonagemSumOrderByAggregateInput = {
    forca?: SortOrder
    agilidade?: SortOrder
    intelecto?: SortOrder
    pvAtual?: SortOrder
    pvMax?: SortOrder
    manaAtual?: SortOrder
    manaMax?: SortOrder
    peAtual?: SortOrder
    peMax?: SortOrder
    defesa?: SortOrder
    protecao?: SortOrder
    esquiva?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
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

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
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

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type EfeitoCountOrderByAggregateInput = {
    id?: SortOrder
    nome?: SortOrder
    key?: SortOrder
    descricao?: SortOrder
    regra?: SortOrder
    multiplicador?: SortOrder
    unidade?: SortOrder
    maxPM?: SortOrder
    custoFixo?: SortOrder
    createdAt?: SortOrder
  }

  export type EfeitoAvgOrderByAggregateInput = {
    multiplicador?: SortOrder
    maxPM?: SortOrder
    custoFixo?: SortOrder
  }

  export type EfeitoMaxOrderByAggregateInput = {
    id?: SortOrder
    nome?: SortOrder
    key?: SortOrder
    descricao?: SortOrder
    regra?: SortOrder
    multiplicador?: SortOrder
    unidade?: SortOrder
    maxPM?: SortOrder
    custoFixo?: SortOrder
    createdAt?: SortOrder
  }

  export type EfeitoMinOrderByAggregateInput = {
    id?: SortOrder
    nome?: SortOrder
    key?: SortOrder
    descricao?: SortOrder
    regra?: SortOrder
    multiplicador?: SortOrder
    unidade?: SortOrder
    maxPM?: SortOrder
    custoFixo?: SortOrder
    createdAt?: SortOrder
  }

  export type EfeitoSumOrderByAggregateInput = {
    multiplicador?: SortOrder
    maxPM?: SortOrder
    custoFixo?: SortOrder
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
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

  export type TalentoCountOrderByAggregateInput = {
    id?: SortOrder
    nome?: SortOrder
    descricao?: SortOrder
    createdAt?: SortOrder
  }

  export type TalentoMaxOrderByAggregateInput = {
    id?: SortOrder
    nome?: SortOrder
    descricao?: SortOrder
    createdAt?: SortOrder
  }

  export type TalentoMinOrderByAggregateInput = {
    id?: SortOrder
    nome?: SortOrder
    descricao?: SortOrder
    createdAt?: SortOrder
  }

  export type ItemCountOrderByAggregateInput = {
    id?: SortOrder
    nome?: SortOrder
    descricao?: SortOrder
    peso?: SortOrder
    valor?: SortOrder
    createdAt?: SortOrder
  }

  export type ItemAvgOrderByAggregateInput = {
    peso?: SortOrder
  }

  export type ItemMaxOrderByAggregateInput = {
    id?: SortOrder
    nome?: SortOrder
    descricao?: SortOrder
    peso?: SortOrder
    valor?: SortOrder
    createdAt?: SortOrder
  }

  export type ItemMinOrderByAggregateInput = {
    id?: SortOrder
    nome?: SortOrder
    descricao?: SortOrder
    peso?: SortOrder
    valor?: SortOrder
    createdAt?: SortOrder
  }

  export type ItemSumOrderByAggregateInput = {
    peso?: SortOrder
  }

  export type MonstroCountOrderByAggregateInput = {
    id?: SortOrder
    nome?: SortOrder
    nd?: SortOrder
    tipo?: SortOrder
    forca?: SortOrder
    agilidade?: SortOrder
    intelecto?: SortOrder
    pvAtual?: SortOrder
    pvMax?: SortOrder
    defesa?: SortOrder
    dadosExtras?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MonstroAvgOrderByAggregateInput = {
    forca?: SortOrder
    agilidade?: SortOrder
    intelecto?: SortOrder
    pvAtual?: SortOrder
    pvMax?: SortOrder
    defesa?: SortOrder
  }

  export type MonstroMaxOrderByAggregateInput = {
    id?: SortOrder
    nome?: SortOrder
    nd?: SortOrder
    tipo?: SortOrder
    forca?: SortOrder
    agilidade?: SortOrder
    intelecto?: SortOrder
    pvAtual?: SortOrder
    pvMax?: SortOrder
    defesa?: SortOrder
    dadosExtras?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MonstroMinOrderByAggregateInput = {
    id?: SortOrder
    nome?: SortOrder
    nd?: SortOrder
    tipo?: SortOrder
    forca?: SortOrder
    agilidade?: SortOrder
    intelecto?: SortOrder
    pvAtual?: SortOrder
    pvMax?: SortOrder
    defesa?: SortOrder
    dadosExtras?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MonstroSumOrderByAggregateInput = {
    forca?: SortOrder
    agilidade?: SortOrder
    intelecto?: SortOrder
    pvAtual?: SortOrder
    pvMax?: SortOrder
    defesa?: SortOrder
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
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
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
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

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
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
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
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