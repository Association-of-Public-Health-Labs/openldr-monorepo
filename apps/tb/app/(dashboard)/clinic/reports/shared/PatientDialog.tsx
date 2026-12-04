import React from 'react';
// import {
//     Dialog,
//     DialogContent,
//     DialogActions,
//     Button,
//     CircularProgress,
//     Typography,
//     Paper,
//     Table,
//     TableBody,
//     TableCell,
//     TableContainer,
//     TableHead,
//     TableRow,
//     Box,
// } from '@repo/design_system_mui';
// import { DialogTitle } from '@mui/material';

import { Dialog } from '@repo/design_system/app/atoms/modals/Dialog';
import { useT } from '@repo/design_system/i18n/store';

import {
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  CircularProgress,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Box,
} from '@mui/material';

interface PatientDialogProps {
    open: boolean;
    onClose: () => void;
    facilityName?: string;
    data: any[];
    loading: boolean;
    error: string | null;
}

export const PatientDialog: React.FC<PatientDialogProps> = ({
    open,
    onClose,
    facilityName,
    data,
    loading,
    error,
}) => {
    const t = useT();
    const title = facilityName ? `${t('Pacientes', 'Patients')} - ${facilityName}` : t('Detalhes dos Pacientes', 'Patient Details');

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="lg"
            fullWidth
            aria-labelledby="patient-dialog-title"
        >
            <DialogTitle id="patient-dialog-title">
                {title}
            </DialogTitle>

            <DialogContent dividers>
                {loading ? (
                    <Box display="flex" justifyContent="center" p={4}>
                        <CircularProgress />
                    </Box>
                ) : error ? (
                    <Typography color="error" variant="body1">
                        {error}
                    </Typography>
                ) : data.length === 0 ? (
                    <Typography variant="body1">{t("Nenhum dado de paciente disponível.", "No patient data available.")}</Typography>
                ) : (
                    <TableContainer component={Paper}>
                        <Table size="small" aria-label={t("Tabela de pacientes", "Patients table")}>
                            <TableHead>
                                <TableRow>
                                    {Object.keys(data[0] || {}).map((key) => (
                                        <TableCell key={key}>
                                            {key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {data.map((row, index) => (
                                    <TableRow key={index}>
                                        {Object.values(row).map((value: any, i) => (
                                            <TableCell key={i}>
                                                {typeof value === 'object' ? JSON.stringify(value) : String(value)}
                                            </TableCell>
                                        ))}
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                )}
            </DialogContent>

            <DialogActions>
                <Button onClick={onClose} color="primary">
                    {t("Fechar", "Close")}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default PatientDialog;
