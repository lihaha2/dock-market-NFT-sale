import localFont from 'next/font/local'

const ProtoMono = localFont({
    src: [
        {
            path: '../../public/fonts/ProtoMonoRegular.ttf',
            weight: '400',
        },
        {
            path: '../../public/fonts/ProtoMonoLight.ttf',
            weight: '300',
        },
        {
            path: '../../public/fonts/ProtoMonoMedium.ttf',
            weight: '500',
        },
        {
            path: '../../public/fonts/ProtoMonoSemiBold.ttf',
            weight: '600',
        },
    ],
    preload: true,
    display: 'swap',
    variable: '--AlteHaasGrotesk',
    fallback: ['sans-serif'],
})

export { ProtoMono }