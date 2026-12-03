/*
 * A sheet is a dialog docked to a viewport edge: only the content differs. The other parts are the
 * dialog parts under sheet names (same Reka anatomy, same header, body and footer styling).
 */
export { default as NwSheetContent, type NwSheetContentProps } from './NwSheetContent.vue'
export { default as NwSheet, type NwDialogProps as NwSheetProps } from '../dialog/NwDialog.vue'
export {
  default as NwSheetTrigger,
  type NwDialogTriggerProps as NwSheetTriggerProps,
} from '../dialog/NwDialogTrigger.vue'
export {
  default as NwSheetHeader,
  type NwDialogHeaderProps as NwSheetHeaderProps,
} from '../dialog/NwDialogHeader.vue'
export {
  default as NwSheetBody,
  type NwDialogBodyProps as NwSheetBodyProps,
} from '../dialog/NwDialogBody.vue'
export {
  default as NwSheetFooter,
  type NwDialogFooterProps as NwSheetFooterProps,
} from '../dialog/NwDialogFooter.vue'
export {
  default as NwSheetTitle,
  type NwDialogTitleProps as NwSheetTitleProps,
} from '../dialog/NwDialogTitle.vue'
export {
  default as NwSheetDescription,
  type NwDialogDescriptionProps as NwSheetDescriptionProps,
} from '../dialog/NwDialogDescription.vue'
export {
  default as NwSheetClose,
  type NwDialogCloseProps as NwSheetCloseProps,
} from '../dialog/NwDialogClose.vue'
export type { SheetVariants } from '../../../theme/sheet.js'
