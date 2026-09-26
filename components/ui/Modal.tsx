"use client";

import { X } from "lucide-react";
import {
    useEffect,
    useRef,
    useState,
    type DialogHTMLAttributes,
    type ReactNode,
} from "react";

export const CLOSE_DURATION = 280;

type ModalProps = Omit<DialogHTMLAttributes<HTMLDialogElement>, "onClose"> & {
    isOpen: boolean;
    onClose: () => void;
    children: ReactNode;
    labelId: string;
    maxWidth?: number;
    minHeight?: number;
    className?: string;
};

export default function Modal({
    isOpen,
    onClose,
    children,
    labelId,
    maxWidth = 440,
    minHeight = 520,
    className,
    ...props
}: ModalProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const [isClosing, setIsClosing] = useState(false);
    const programmaticCloseRef = useRef(false);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (isOpen) {
            setIsClosing(false);
            if (!dialog.open) {
                dialog.showModal();
                new Audio("/audio/click.mp3").play().catch(() => {});
            }
        } else if (dialog.open) {
            setIsClosing(true);
            new Audio("/audio/click.mp3").play().catch(() => {});
            const timer = setTimeout(() => {
                programmaticCloseRef.current = true;
                dialog.close();
                setIsClosing(false);
            }, CLOSE_DURATION);
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    useEffect(() => {
        const dialog = dialogRef.current;
        return () => {
            if (dialog?.open) {
                programmaticCloseRef.current = true;
                dialog.close();
            }
        };
    }, []);

    useEffect(() => {
        const dialog = dialogRef.current;
        const handleClose = () => {
            if (programmaticCloseRef.current) {
                programmaticCloseRef.current = false;
                return;
            }
            onClose();
        };
        dialog?.addEventListener("close", handleClose);
        return () => dialog?.removeEventListener("close", handleClose);
    }, [onClose]);

    useEffect(() => {
        const dialog = dialogRef.current;
        const handleClick = (e: MouseEvent) => {
            if (e.target === dialog) onClose();
        };
        dialog?.addEventListener("click", handleClick);
        return () => dialog?.removeEventListener("click", handleClick);
    }, [onClose]);

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby={labelId}
            className={`border-outline bg-panel text-heading shadow-retro-lg relative w-[calc(100%-32px)] rounded-2xl border-2 px-7 py-8 outline-none open:flex open:flex-col ${
                isClosing ? "dialog-closing" : "dialog-opening"
            } ${className ?? ""}`}
            style={{ maxWidth, minHeight }}
            {...props}
        >
            <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="text-heading absolute top-3 right-3 cursor-pointer transition-colors hover:text-pink-600 dark:hover:text-pink-400"
            >
                <X size={20} />
            </button>
            {children}
        </dialog>
    );
}

export type { ModalProps };
