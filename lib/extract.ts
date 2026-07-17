import * as cheerio from "cheerio";
import type { LandingPage } from "./types";
const MAX = 12000;
function clean(value: string) { return value.replace(/\s+/g, " ").trim(); }
function isPrivate(host: string) { return host === "localhost" || host.endsWith(".local") || /^(127\.|10\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[0-1])\.)/.test(host); }
function validateUrl(raw: string) { let url: URL; try { url = new URL(raw); } catch { throw new Error("Enter a valid, complete landing-page URL."); } if (!/^https?:$/.test(url.protocol) || isPrivate(url.hostname)) throw new Error("Only public http(s) URLs can be analyzed."); return url; }
async function fetchPublicPage(start: URL, signal: AbortSignal) { let url = start; for (let hop=0; hop<5; hop++) { const res = await fetch(url, { signal, redirect:"manual", headers:{"User-Agent":"Mozilla/5.0 (compatible; FitAnalyzer/1.0)"}, cache:"no-store" }); if (res.status >= 300 && res.status < 400) { const location=res.headers.get("location"); if (!location) throw new Error("Landing page returned an invalid redirect."); url=validateUrl(new URL(location,url).toString()); continue; } if (!res.ok) throw new Error(`The page returned ${res.status}.`); return res; } throw new Error("Landing page redirected too many times."); }
export async function extractLandingPage(rawUrl:string): Promise<LandingPage> {
 const url = validateUrl(rawUrl); const timeout = Number(process.env.LANDING_PAGE_TIMEOUT_MS ?? 12000); const controller = new AbortController(); const timer = setTimeout(() => controller.abort(), timeout);
 let html: string;
 try { const res = await fetchPublicPage(url, controller.signal); const type=res.headers.get("content-type") ?? ""; if (!type.includes("text/html")) throw new Error("URL did not return an HTML landing page."); html = await res.text(); } catch (e) { if ((e as Error).name === "AbortError") throw new Error("Landing page timed out. Please try another URL."); throw new Error(`Could not fetch landing page: ${(e as Error).message}`); } finally { clearTimeout(timer); }
 const $ = cheerio.load(html); $("script,style,noscript,svg,iframe").remove();
 const text = (selector:string, limit=20) => $(selector).map((_,e)=>clean($(e).text())).get().filter(Boolean).slice(0,limit);
 const headings = text("h1,h2,h3", 25); const buttons = text("button,a", 30).filter(x=>/start|get|buy|shop|try|book|join|sign|learn|download|claim|subscribe|add/i.test(x));
 const body = clean($("main,article,[role=main],body").first().text()).slice(0,MAX);
 return { url:url.toString(), title:clean($("title").first().text()), metaDescription:$("meta[name=description]").attr("content")?.trim() ?? "", headings, hero:headings.slice(0,3), ctas:[...new Set(buttons)].slice(0,12), body, images:$("img[alt]").map((_,e)=>clean($(e).attr("alt") ?? "")).get().filter(Boolean).slice(0,12) };
}