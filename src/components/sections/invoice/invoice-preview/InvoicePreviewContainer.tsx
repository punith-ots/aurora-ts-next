'use client';

import { Container, Paper } from '@mui/material';
import { InvoicePreviewItem } from 'types/invoice';
import SimpleBar from 'components/base/SimpleBar';
import InvoiceHistory from './InvoiceHistory';
import InvoiceTable from './InvoiceTable';

interface InvoicePreviewContainerProps {
  invoiceDate: InvoicePreviewItem;
}

const InvoicePreviewContainer = ({ invoiceDate }: InvoicePreviewContainerProps) => {
  return (
    <>
      <SimpleBar sx={{ mb: 4, width: 1 }}>
        <Container maxWidth={false} sx={{ width: 960 }} disableGutters>
          <Paper variant="outlined" sx={{ p: { xs: 3, md: 5 }, border: 1, borderColor: 'divider' }}>
            <InvoiceTable invoice={invoiceDate} />
          </Paper>
        </Container>
      </SimpleBar>
      <Paper
        variant="outlined"
        sx={{ p: { xs: 3, md: 5 }, border: 1, borderColor: 'divider', maxWidth: 960, mx: 'auto' }}
      >
        <InvoiceHistory />
      </Paper>
    </>
  );
};

export default InvoicePreviewContainer;
