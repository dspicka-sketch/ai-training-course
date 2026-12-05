import { makeRouteHandler } from "@keystatic/next/route-handler";
import config, { editorReady, useGithub } from "../../../../../keystatic.config";

// Until the GitHub App is connected (see CMS.md), the live site has nowhere
// to save edits, so the editor's API stays off there.
const notReady = () => new Response("Content editor not set up yet.", { status: 404 });

// Preview deployments may not get the GitHub App secrets, so the editor stays
// off there instead of failing the whole build.
const githubSecrets = Boolean(process.env.KEYSTATIC_GITHUB_CLIENT_ID && process.env.KEYSTATIC_GITHUB_CLIENT_SECRET);
const ready = editorReady && (!useGithub || githubSecrets);

const handlers = ready ? makeRouteHandler({ config }) : { GET: notReady, POST: notReady };

export const { GET, POST } = handlers;
