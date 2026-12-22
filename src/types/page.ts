/** Props of a page or layout below the `[lng]` segment. */
export type PageProps = {
  params: Promise<{
    lng: string;
  }>;
};

/** Props of a page that also has an `[id]` segment. */
export type PageWithIdProps = PageProps & { params: Promise<{ id: string }> };
