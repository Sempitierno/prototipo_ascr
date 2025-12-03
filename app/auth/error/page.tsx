import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Heart } from "lucide-react"

export default async function ErrorPage({
  searchParams,
}: {
  searchParams: Promise<{ error: string }>
}) {
  const params = await searchParams

  return (
    <div className="flex min-h-screen w-full items-center justify-center p-6 md:p-10 bg-gradient-to-b from-blue-50 to-white">
      <div className="w-full max-w-sm">
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="h-10 w-10 text-blue-600" />
            <span className="text-2xl font-bold text-blue-900">Fundación Apoyo</span>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Ocurrió un Error</CardTitle>
            </CardHeader>
            <CardContent>
              {params?.error ? (
                <p className="text-sm text-muted-foreground">Código de error: {params.error}</p>
              ) : (
                <p className="text-sm text-muted-foreground">Ha ocurrido un error inesperado.</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
