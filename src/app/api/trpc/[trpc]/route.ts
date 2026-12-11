import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { createTRPCContext, createTRPCContextInner } from "@/trpc/init";
import { appRouter } from "@/trpc/routers/_app";
import { NextApiRequest, NextApiResponse } from "next";

const handler = (req: NextApiRequest, res: NextApiResponse) =>
    fetchRequestHandler({
        endpoint: "/api/trpc",
        req,
        router: appRouter,
        createContext: (opts) => createTRPCContext({ req, info: opts.info, res }),
    });

export { handler as GET, handler as POST };
