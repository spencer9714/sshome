import { DocumentLayout, baseMetadata } from '@/components/document-layout';

export const metadata = baseMetadata;

export default function SetupLayout({ children }: { children: React.ReactNode }) {
  return <DocumentLayout language="en" standalone>{children}</DocumentLayout>;
}
