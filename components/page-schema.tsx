import StructuredData from '@/components/structured-data'

interface PageSchemaProps {
  path: string
  title: string
  description: string
  /** Short name shown as the last breadcrumb item. */
  crumb: string
  /** Optional parent between Home and this page. */
  parent?: { name: string; url: string }
}

/**
 * Describes a public page and its place in the site using the same title and
 * description as its metadata. It adds no claim that the page does not show.
 */
export default function PageSchema({ path, title, description, crumb, parent }: PageSchemaProps) {
  return (
    <>
      <StructuredData type="WebPage" pageTitle={title} pageDescription={description} pagePath={path} />
      <StructuredData
        type="BreadcrumbList"
        breadcrumbs={[{ name: 'Home', url: '/' }, ...(parent ? [parent] : []), { name: crumb, url: path }]}
      />
    </>
  )
}
