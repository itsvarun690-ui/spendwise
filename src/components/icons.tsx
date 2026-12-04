import type { ComponentType, SVGProps } from 'react';
import {
  SaxAddLinear,
  SaxArrowDown2Linear,
  SaxArrowLeft2Linear,
  SaxArrowLeftLinear,
  SaxArrowRight2Linear,
  SaxArrowRightLinear,
  SaxBankLinear,
  SaxCalendarLinear,
  SaxCarLinear,
  SaxCardLinear,
  SaxChartSquareLinear,
  SaxCheckLinear,
  SaxClipboardTextLinear,
  SaxCloseCircleLinear,
  SaxCoffeeLinear,
  SaxDocumentDownloadLinear,
  SaxDocumentTextLinear,
  SaxDocumentUploadLinear,
  SaxEyeLinear,
  SaxFilterLinear,
  SaxGameLinear,
  SaxHeartLinear,
  SaxHomeLinear,
  SaxHouseLinear,
  SaxLockLinear,
  SaxLogoutLinear,
  SaxMagicStarLinear,
  SaxMessageQuestionLinear,
  SaxMinusLinear,
  SaxMobileLinear,
  SaxMoneyLinear,
  SaxReceiptLinear,
  SaxSearchNormalLinear,
  SaxSetting2Linear,
  SaxShieldTickLinear,
  SaxShoppingBagLinear,
  SaxSliderHorizontalLinear,
  SaxTagLinear,
  SaxTaskSquareLinear,
  SaxTrendDownLinear,
  SaxTrendUpLinear,
  SaxTrashLinear,
  SaxWallet1Linear,
  SaxWallet2Linear,
  SaxWalletAdd1Linear,
  SaxWalletMoneyLinear,
} from '@meysam213/iconsax-react';

type IconProps = SVGProps<SVGSVGElement> & { size?: number | string };
type IconGlyph = ComponentType<SVGProps<SVGSVGElement>>;

function sized(glyph: IconGlyph): ComponentType<IconProps> {
  const Glyph = glyph;
  const Icon = ({ size = 24, width, height, style, ...props }: IconProps) => (
    <Glyph
      width={width}
      height={height}
      style={{
        ...style,
        width: style?.width ?? width ?? size,
        height: style?.height ?? height ?? size,
      }}
      {...props}
    />
  );
  Icon.displayName = 'IconsaxLinearIcon';
  return Icon;
}

export const Add = sized(SaxAddLinear);
export const ArrowDownLeft = sized(SaxTrendDownLinear);
export const ArrowDownRight = sized(SaxTrendDownLinear);
export const ArrowUpRight = sized(SaxTrendUpLinear);
export const ArrowLeft = sized(SaxArrowLeftLinear);
export const ArrowRight = sized(SaxArrowRightLinear);
export const Banknote = sized(SaxMoneyLinear);
export const CalendarDays = sized(SaxCalendarLinear);
export const Car = sized(SaxCarLinear);
export const Check = sized(SaxCheckLinear);
export const ChevronDown = sized(SaxArrowDown2Linear);
export const ChevronLeft = sized(SaxArrowLeft2Linear);
export const ChevronRight = sized(SaxArrowRight2Linear);
export const ChartSquare = sized(SaxChartSquareLinear);
export const CircleHelp = sized(SaxMessageQuestionLinear);
export const ClipboardList = sized(SaxClipboardTextLinear);
export const Coffee = sized(SaxCoffeeLinear);
export const CloseCircle = sized(SaxCloseCircleLinear);
export const CreditCard = sized(SaxCardLinear);
export const DocumentDownload = sized(SaxDocumentDownloadLinear);
export const DocumentText = sized(SaxDocumentTextLinear);
export const DocumentUpload = sized(SaxDocumentUploadLinear);
export const Download = DocumentDownload;
export const Eye = sized(SaxEyeLinear);
export const FileText = DocumentText;
export const Filter = sized(SaxFilterLinear);
export const Game = sized(SaxGameLinear);
export const Heart = sized(SaxHeartLinear);
export const Home = sized(SaxHomeLinear);
export const House = sized(SaxHouseLinear);
export const Landmark = sized(SaxBankLinear);
export const ListChecks = sized(SaxTaskSquareLinear);
export const LockKeyhole = sized(SaxLockLinear);
export const LogOut = sized(SaxLogoutLinear);
export const MagicStar = sized(SaxMagicStarLinear);
export const Minus = sized(SaxMinusLinear);
export const Money = sized(SaxMoneyLinear);
export const Mobile = sized(SaxMobileLinear);
export const Smartphone = Mobile;
export const PiggyBank = sized(SaxWalletAdd1Linear);
export const Plus = Add;
export const Receipt = sized(SaxReceiptLinear);
export const Search = sized(SaxSearchNormalLinear);
export const Settings = sized(SaxSetting2Linear);
export const ShieldCheck = sized(SaxShieldTickLinear);
export const ShoppingBag = sized(SaxShoppingBagLinear);
export const SlidersHorizontal = sized(SaxSliderHorizontalLinear);
export const Sparkles = sized(SaxMagicStarLinear);
export const Tag = sized(SaxTagLinear);
export const Trash2 = sized(SaxTrashLinear);
export const TrendDown = sized(SaxTrendDownLinear);
export const TrendUp = sized(SaxTrendUpLinear);
export const TrendingUp = TrendUp;
export const Upload = DocumentUpload;
export const Utensils = Coffee;
export const Wallet = sized(SaxWallet1Linear);
export const WalletCards = sized(SaxWallet2Linear);
export const WalletMoney = sized(SaxWalletMoneyLinear);
export const X = CloseCircle;
