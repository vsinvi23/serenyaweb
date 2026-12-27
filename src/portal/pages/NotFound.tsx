import { ButtonLink, PageHero } from "../components/ui";

export default function NotFound() {
  return (
    <PageHero
      eyebrow="404"
      title="Page not found"
      lead="The page you are looking for does not exist."
      actions={<ButtonLink to="/">Back to home</ButtonLink>}
    />
  );
}
