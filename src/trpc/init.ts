import { inferAsyncReturnType, initTRPC } from "@trpc/server";
import { cache } from "react";
import { CreateNextContextOptions } from "@trpc/server/adapters/next";
import prisma from "@/lib/prisma/prisma-client";
import superjson from "superjson";

interface CreateInnerContextOptions extends Partial<CreateNextContextOptions> {
    // session: SecureServerSessionOptions | null;
}

export const createTRPCContextInner = cache(async (opts?: CreateInnerContextOptions) => {
    return { prisma };
});

export type Context = Awaited<ReturnType<typeof createTRPCContextInner>>;

export async function createTRPCContext(opts: CreateNextContextOptions) {
    // const session = getSessionFromCookie(opts.req);
    const contextInner = await createTRPCContextInner({});
    return {
        ...contextInner,
        req: opts.req,
        res: opts.res,
    };
}

// Avoid exporting the entire t-object
// since it's not very descriptive.
// For instance, the use of a t variable
// is common in i18n libraries.
const t = initTRPC.context<Context>().create({
    /**
     * @see https://trpc.io/docs/server/data-transformers
     */
    transformer: superjson,
});

// Base router and procedure helpers
export const createTRPCRouter = t.router;
export const baseProcedure = t.procedure;
export const createCallerFactory = t.createCallerFactory;
