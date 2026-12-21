import { cn } from '@/utils/cn.js'

/**
 * The Tech26 logo. Its colours are theme variables (`--c-logo-*` in
 * `index.css`): the navy letters turn white on the dark theme and the blue and
 * violet are slightly lighter there. Size it with `className`.
 */
export default function Logo({ className = 'h-6 w-auto sm:h-7' }) {
  return (
    <svg
      viewBox="0 0 1827 371"
      className={cn('block shrink-0', className)}
      role="img"
      aria-label="Tech26"
      focusable="false"
    >
      <path fill="var(--c-logo-blue)" fillRule="evenodd" d={BLUE} />
      <path fill="var(--c-logo-violet)" d={VIOLET} />
      <path fill="var(--c-logo-ink)" fillRule="evenodd" d={INK} />
    </svg>
  )
}

/** The logo's shape as thin lines, for use as a large backdrop. */
export function LogoOutline({ className }) {
  return (
    <svg
      viewBox="0 0 1827 371"
      className={cn('block overflow-visible', className)}
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke="var(--c-muted)" strokeWidth="1" opacity="0.45">
        {[BLUE, VIOLET, INK].map((d) => (
          <path key={d} d={d} vectorEffect="non-scaling-stroke" />
        ))}
      </g>
    </svg>
  )
}

/** The T and the 26, the folded facets over them, and the letters "ech". */
const BLUE =
  'M0 1.5L412.5 0L496.3 53L293.9 147L293.9 295.1L100.4 371.2L100.4 112L0 112ZM1198 143.3L1198 136.2C1198 86.4 1235.1 53 1276.8 53L1424.5 53C1477 53 1508.6 90 1508.6 133.2L1508.6 161.8C1508.6 205.3 1480.8 235.2 1435.8 243.8L1321.6 265.5C1294.3 270.7 1279 285.9 1279 297.3L1505.6 297.3L1505.6 369.8L1198 369.8L1198 310.8C1198 250.4 1241.9 207.5 1308.8 194.3L1403.7 175.6C1415.9 173.2 1425 162.3 1425 150.9L1425 140.9C1425 130.7 1415.5 122.6 1402.4 122.6L1299.6 122.6C1286.1 122.6 1277.4 130.7 1277.4 140.5L1277.4 143.3ZM1822.8 53L1785.8 122.6L1629.3 122.6C1616 122.6 1604.3 133.2 1604.3 147.4L1604.3 183.4C1610 177.8 1619 175 1630 175L1743.9 175C1793 175 1827 209.4 1827 251.4L1827 288.5C1827 335.7 1789 370.3 1742.5 370.3L1600.6 370.3C1558.6 370.3 1522 333.7 1522 297.6L1522 152.2C1522 90.2 1565.9 53 1617.1 53ZM1603.7 270L1603.7 263.2C1603.7 249.5 1614.1 240.6 1626.9 240.6L1718.8 240.6C1734.2 240.6 1743 252.5 1743 266L1743 276.6C1743 289.2 1732.8 300.6 1720.2 300.6L1627.8 300.6C1612.6 300.6 1603.7 290 1603.7 278Z'
const VIOLET =
  'M496.3 53L293.9 147L293.9 295.1L222.2 323.2L222.2 89.4ZM1438.6 53L1424.5 53C1475.3 53 1506.5 87.7 1508.5 129L1508.6 129L1419.8 129C1415.8 125.1 1409.6 122.6 1402.4 122.6L1402.8 122.6ZM1771.4 53L1822.8 53L1785.8 122.6L1735.6 122.6Z'
const INK =
  'M607.6 369.8L414.8 369.8C361.7 369.8 327.8 331.7 327.8 290.6L327.8 207.9C327.8 153.1 370.1 120.8 426.1 120.8L543.2 120.8C592.1 120.8 621 152.7 621 190.5L621 215.7C621 251 600.4 271 567.1 271L414 271L414 273.8C414 286.3 427.8 299 444.6 299L607.6 299ZM414 214.5L414 211.5C414 195.8 427.7 182.2 448.1 182.2L516.1 182.2C526.4 182.2 533.5 189.6 533.5 199.8L533.5 214.5ZM887.6 369.8L722.1 369.8C668.2 369.8 632 334 632 290.3L632 221.8C632 158.5 678.5 120.8 731.1 120.8L887.6 120.8L887.6 188L754.1 188C731.8 188 716 202.1 716 225.5L716 266.2C716 284.2 730.3 298 748.9 298L887.6 298ZM906 41L989 41L989 138.8C994.5 128 1006 120.8 1026 120.8L1110.8 120.8C1148.4 120.8 1181.4 148.8 1181.4 193.9L1181.4 369.8L1090 369.8L1090 226.5C1090 203.9 1076.4 190.7 1055.3 190.7L1023.7 190.7C1001.5 190.7 989 204.2 989 228L989 369.8L906 369.8Z'
