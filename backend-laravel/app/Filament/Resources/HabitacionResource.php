<?php

namespace App\Filament\Resources;

use App\Filament\Resources\HabitacionResource\Pages;
use App\Models\Habitacion;
use App\Models\TipoHabitacion;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

class HabitacionResource extends Resource
{
    protected static ?string $model = Habitacion::class;

    protected static ?string $navigationIcon = 'heroicon-o-home';

    protected static ?string $modelLabel = 'Habitacion';

    protected static ?string $pluralModelLabel = 'Habitaciones';

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\TextInput::make('numero_habitacion')
                    ->required()
                    ->maxLength(10)
                    ->unique(ignoreRecord: true)
                    ->label('Numero de Habitacion'),
                Forms\Components\Select::make('tipo_habitacion_id')
                    ->relationship('tipoHabitacion', 'nombre')
                    ->required()
                    ->label('Tipo de Habitacion')
                    ->reactive()
                    ->afterStateUpdated(function ($state, callable $set) {
                        $tipo = TipoHabitacion::find($state);
                        if ($tipo) {
                            $set('precio_por_noche', $tipo->precio);
                        }
                    }),
                Forms\Components\TextInput::make('precio_por_noche')
                    ->required()
                    ->numeric()
                    ->prefix('Bs')
                    ->label('Precio por Noche'),
                Forms\Components\Select::make('estado')
                    ->options([
                        'disponible' => 'Disponible',
                        'ocupada' => 'Ocupada',
                        'en_mantenimiento' => 'En Mantenimiento',
                    ])
                    ->required()
                    ->default('disponible')
                    ->label('Estado'),
                Forms\Components\Textarea::make('descripcion')
                    ->maxLength(500)
                    ->columnSpanFull()
                    ->label('Descripcion'),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('numero_habitacion')
                    ->searchable()
                    ->sortable()
                    ->label('Numero'),
                Tables\Columns\TextColumn::make('tipoHabitacion.nombre')
                    ->searchable()
                    ->sortable()
                    ->label('Tipo'),
                Tables\Columns\TextColumn::make('precio_por_noche')
                    ->money('BOB')
                    ->sortable()
                    ->label('Precio'),
                Tables\Columns\BadgeColumn::make('estado')
                    ->colors([
                        'success' => 'disponible',
                        'danger' => 'ocupada',
                        'warning' => 'en_mantenimiento',
                    ])
                    ->label('Estado'),
                Tables\Columns\TextColumn::make('created_at')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true)
                    ->label('Creado'),
            ])
            ->filters([
                Tables\Filters\SelectFilter::make('tipo_habitacion_id')
                    ->relationship('tipoHabitacion', 'nombre')
                    ->label('Tipo de Habitacion'),
                Tables\Filters\SelectFilter::make('estado')
                    ->options([
                        'disponible' => 'Disponible',
                        'ocupada' => 'Ocupada',
                        'en_mantenimiento' => 'En Mantenimiento',
                    ])
                    ->label('Estado'),
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
                Tables\Actions\DeleteAction::make(),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make(),
                ]),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListHabitacions::route('/'),
            'create' => Pages\CreateHabitacion::route('/create'),
            'edit' => Pages\EditHabitacion::route('/{record}/edit'),
        ];
    }
}