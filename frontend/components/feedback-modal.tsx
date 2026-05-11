import React, { useCallback, useState } from 'react';
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export type FeedbackVariant = 'info' | 'success' | 'warning' | 'error' | 'confirm';

type FeedbackModalProps = {
  visible: boolean;
  title: string;
  message: string;
  variant: FeedbackVariant;
  confirmText?: string;
  cancelText?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
  onClose: () => void;
};

type OpenModalOptions = {
  title: string;
  message: string;
  variant?: FeedbackVariant;
  confirmText?: string;
  cancelText?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
};

type ConfirmOptions = {
  onCancel?: () => void;
  confirmText?: string;
  cancelText?: string;
};

type ModalState = {
  visible: boolean;
  title: string;
  message: string;
  variant: FeedbackVariant;
  confirmText?: string;
  cancelText?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
};

const variantVisuals: Record<FeedbackVariant, { color: string; emoji: string }> = {
  info: { color: '#2563eb', emoji: 'ℹ️' },
  success: { color: '#16a34a', emoji: '✅' },
  warning: { color: '#d97706', emoji: '⚠️' },
  error: { color: '#dc2626', emoji: '⛔' },
  confirm: { color: '#1d4ed8', emoji: '❓' },
};

const defaultConfirmLabels: Record<FeedbackVariant, string> = {
  info: 'Fechar',
  success: 'Fechar',
  warning: 'Entendi',
  error: 'Ok',
  confirm: 'Confirmar',
};

export const FeedbackModal: React.FC<FeedbackModalProps> = ({
  visible,
  title,
  message,
  variant,
  confirmText,
  cancelText,
  onConfirm,
  onCancel,
  onClose,
}) => {
  const visuals = variantVisuals[variant];
  const isConfirm = variant === 'confirm' || !!cancelText;

  const handleConfirm = useCallback(() => {
    onClose();
    if (onConfirm) {
      onConfirm();
    }
  }, [onClose, onConfirm]);

  const handleCancel = useCallback(() => {
    onClose();
    if (onCancel) {
      onCancel();
    }
  }, [onClose, onCancel]);

  const resolvedConfirmText =
    confirmText || defaultConfirmLabels[variant] || defaultConfirmLabels.info;

  return (
    <Modal
      animationType="fade"
      transparent
      statusBarTranslucent
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContent}>
          <View
            style={[
              styles.iconContainer,
              { backgroundColor: `${visuals.color}1A` },
            ]}
          >
            <Text style={[styles.iconText, { color: visuals.color }]}>
              {visuals.emoji}
            </Text>
          </View>

          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>

          <View style={styles.buttonsRow}>
            {isConfirm && (
              <TouchableOpacity
                accessibilityRole="button"
                onPress={handleCancel}
                style={[styles.button, styles.cancelButton]}
              >
                <Text style={[styles.buttonText, styles.cancelButtonText]}>
                  {cancelText || 'Cancelar'}
                </Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              accessibilityRole="button"
              onPress={handleConfirm}
              style={[styles.button, { backgroundColor: visuals.color }]}
            >
              <Text style={styles.buttonText}>{resolvedConfirmText}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export const useFeedbackModal = () => {
  const [modalState, setModalState] = useState<ModalState>({
    visible: false,
    title: '',
    message: '',
    variant: 'info',
    confirmText: defaultConfirmLabels.info,
    cancelText: undefined,
    onConfirm: undefined,
    onCancel: undefined,
  });

  const closeModal = useCallback(() => {
    setModalState((prev) => ({ ...prev, visible: false }));
  }, []);

  const openModal = useCallback((options: OpenModalOptions) => {
    setModalState({
      visible: true,
      title: options.title,
      message: options.message,
      variant: options.variant ?? 'info',
      confirmText:
        options.confirmText || defaultConfirmLabels[options.variant ?? 'info'],
      cancelText: options.cancelText,
      onConfirm: options.onConfirm,
      onCancel: options.onCancel,
    });
  }, []);

  const showInfo = useCallback(
    (title: string, message: string) =>
      openModal({ title, message, variant: 'info' }),
    [openModal],
  );

  const showSuccess = useCallback(
    (title: string, message: string) =>
      openModal({ title, message, variant: 'success', confirmText: 'Fechar' }),
    [openModal],
  );

  const showWarning = useCallback(
    (title: string, message: string) =>
      openModal({ title, message, variant: 'warning', confirmText: 'Entendi' }),
    [openModal],
  );

  const showError = useCallback(
    (title: string, message: string) =>
      openModal({ title, message, variant: 'error', confirmText: 'Ok' }),
    [openModal],
  );

  const showConfirm = useCallback(
    (
      title: string,
      message: string,
      onConfirm: () => void,
      options?: ConfirmOptions,
    ) =>
      openModal({
        title,
        message,
        variant: 'confirm',
        onConfirm,
        onCancel: options?.onCancel,
        confirmText: options?.confirmText,
        cancelText: options?.cancelText ?? 'Cancelar',
      }),
    [openModal],
  );

  // objeto que você espalha no componente: <FeedbackModalComponent {...modalConfig} />
  const modalConfig: FeedbackModalProps = {
    ...modalState,
    onClose: closeModal,
  };

  return {
    modalConfig,
    closeModal,
    showInfo,
    showSuccess,
    showWarning,
    showError,
    showConfirm,
  };
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 22,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  iconText: {
    fontSize: 26,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
    color: '#0f172a',
  },
  message: {
    fontSize: 15,
    lineHeight: 22,
    color: '#475569',
    marginBottom: 18,
  },
  buttonsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
  button: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
  },
  cancelButton: {
    backgroundColor: '#e2e8f0',
  },
  cancelButtonText: {
    color: '#0f172a',
  },
});

export default FeedbackModal;
