import { Link } from 'react-router-dom';

/* A link. Site paths ("/catering/#consulting") change page without a reload;
   everything else (#anchors, https:, mailto:) is an ordinary <a>. */
export function A({ href, ...rest }) {
  if (href && href.startsWith('/')) return <Link to={href} {...rest} />;
  return <a href={href} {...rest} />;
}
