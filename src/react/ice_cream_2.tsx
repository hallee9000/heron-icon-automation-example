import { forwardRef, type ComponentPropsWithoutRef } from "react"

type IconProps = Omit<ComponentPropsWithoutRef<"svg">, "size" | "dangerouslySetInnerHTML"> & { size?: number | string }

const IconIceCream2 = forwardRef<SVGSVGElement, IconProps>(function IconIceCream2({ size, width, height, children, ...svgProps }, ref) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" {...svgProps} width={width ?? size ?? "24"} height={height ?? size ?? "24"} ref={ref}>
      <path opacity="0.3" d="M12.2082 5.42593C13.9655 3.66857 16.8148 3.66857 18.5722 5.42593C20.3295 7.18329 20.3295 10.0325 18.5722 11.7899L11.8546 18.5074C11.4641 18.8979 10.8309 18.8979 10.4404 18.5074L5.49065 13.5576C5.10012 13.1671 5.10012 12.534 5.49065 12.1434L12.2082 5.42593Z" fill="currentColor" />
      <path d="M7.96564 16.0325L5.13721 18.8609M13.9759 7.90069L9.73325 12.1433M16.0972 10.022L11.8546 14.2647M5.49071 13.5576L10.4404 18.5074C10.8309 18.8979 11.4641 18.8979 11.8546 18.5074L18.5722 11.7899C20.3295 10.0325 20.3295 7.18329 18.5722 5.42593C16.8148 3.66857 13.9655 3.66857 12.2082 5.42593L5.49071 12.1434C5.10018 12.534 5.10018 13.1671 5.49071 13.5576Z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      {children}
    </svg>
  )
})

IconIceCream2.displayName = "IconIceCream2"

export default IconIceCream2
