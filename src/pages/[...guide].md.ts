import type { APIRoute } from 'astro';
import { guideMarkdown, guidePaths } from '../guides';

export const getStaticPaths = guidePaths;

export const GET: APIRoute = ({ props, site }) => new Response(guideMarkdown(props.guide, site));
