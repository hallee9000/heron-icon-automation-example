import { forwardRef, type ComponentPropsWithoutRef } from "react"

type IconProps = Omit<ComponentPropsWithoutRef<"svg">, "size" | "dangerouslySetInnerHTML"> & { size?: number | string }

const IconIceCream = forwardRef<SVGSVGElement, IconProps>(function IconIceCream({ size, width, height, children, ...svgProps }, ref) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" {...svgProps} width={width ?? size ?? "24"} height={height ?? size ?? "24"} ref={ref}>
      <path opacity="0.3" d="M12 2C9.8923 2 8.09109 3.30337 7.35492 5.14699C5.42423 5.65349 4 7.41042 4 9.5C4 9.71728 4.01547 9.93154 4.04552 10.1416C4.07683 10.3605 4.19361 10.6023 4.30536 10.7938L10.2724 21.0231C11.0442 22.3461 12.9558 22.3461 13.7276 21.0231L19.6946 10.7938C19.8064 10.6023 19.9232 10.3605 19.9545 10.1416C19.9845 9.93154 20 9.71728 20 9.5C20 7.41041 18.5758 5.65347 16.6451 5.14698C15.9089 3.30337 14.1077 2 12 2Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor" />
      <path d="M12 9.5C12 7.567 13.567 6 15.5 6C17.433 6 19 7.567 19 9.5C19 9.66976 18.9879 9.8367 18.9646 10M12 9.5V11.5M12 9.5C12 7.567 10.433 6 8.5 6C6.567 6 5 7.567 5 9.5C5 9.66976 5.01209 9.8367 5.03544 10M12 11.5C16 11.5 19 10 19 10L12.8638 20.5192C12.4779 21.1807 11.5221 21.1807 11.1362 20.5192L5 10C5 10 8 11.5 12 11.5ZM15.8739 6C15.4299 4.27477 13.8638 3 12 3C10.1361 3 8.57002 4.27477 8.12598 6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      {children}
    </svg>
  )
})

IconIceCream.displayName = "IconIceCream"

export default IconIceCream
