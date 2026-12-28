import type { APIRoute } from 'astro';
import gallery from '../../examples/gallery.mjs?raw';
import test from '../../examples/gallery.test.mjs?raw';

export const getStaticPaths = () => [
  { params: { file: 'gallery.mjs' }, props: { code: gallery } },
  { params: { file: 'gallery.test.mjs' }, props: { code: test } },
];

export const GET: APIRoute = ({ props }) => new Response(props.code);
